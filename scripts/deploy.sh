#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

# Preserve explicit caller environment overrides before reading local config.
_CLI_DEPLOY_HOST="${DEPLOY_HOST-}"
_CLI_DEPLOY_DIR="${DEPLOY_DIR-}"
_CLI_DEPLOY_OWNER="${DEPLOY_OWNER-}"
_CLI_DEPLOY_URL="${DEPLOY_URL-${SITE_URL-}}"
_CLI_SKIP_BUILD="${SKIP_BUILD-}"
_CLI_DRY_RUN="${DRY_RUN-}"

DEPLOY_ENV_FILE="${DEPLOY_ENV_FILE:-${ROOT_DIR}/.env.deploy.local}"
if [ -f "${DEPLOY_ENV_FILE}" ]; then
  while IFS= read -r raw_line || [ -n "${raw_line}" ]; do
    line="${raw_line%$'\r'}"
    case "${line}" in
      ""|\#*) continue ;;
    esac
    key="${line%%=*}"
    val="${line#*=}"
    # Strip optional surrounding single or double quotes.
    case "${val}" in
      \"*\") val="${val#\"}" ; val="${val%\"}" ;;
      \'*\') val="${val#\'}" ; val="${val%\'}" ;;
    esac
    case "${key}" in
      DEPLOY_HOST)  DEPLOY_HOST="${val}" ;;
      DEPLOY_DIR)   DEPLOY_DIR="${val}" ;;
      DEPLOY_OWNER) DEPLOY_OWNER="${val}" ;;
      DEPLOY_URL)   DEPLOY_URL="${val}" ;;
      SITE_URL)     SITE_URL="${val}" ;;
    esac
  done < "${DEPLOY_ENV_FILE}"
fi

DEPLOY_HOST="${_CLI_DEPLOY_HOST:-${DEPLOY_HOST:-}}"
DEPLOY_DIR="${_CLI_DEPLOY_DIR:-${DEPLOY_DIR:-}}"
DEPLOY_OWNER="${_CLI_DEPLOY_OWNER:-${DEPLOY_OWNER:-}}"
DEPLOY_URL="${_CLI_DEPLOY_URL:-${DEPLOY_URL:-${SITE_URL:-}}}"
SKIP_BUILD="${_CLI_SKIP_BUILD:-0}"
DRY_RUN="${_CLI_DRY_RUN:-0}"

usage() {
  cat <<'EOF'
Usage: scripts/deploy.sh [--dry-run] [--skip-build] [-h|--help]

Builds, validates, and deploys the AI DIY static site whitelist
(index.html, read/, assets/) to a remote server over SSH + rsync.

Configuration is read from environment variables or an optional git-ignored
local file at `.env.deploy.local` (env vars take precedence):

  DEPLOY_HOST   (required) SSH host alias or user@host (e.g. your-server)
  DEPLOY_DIR    (required) Remote webroot directory (e.g. /var/www/ai-diy)
  DEPLOY_OWNER  (optional) Remote chown target (e.g. www-data:www-data)
  DEPLOY_URL    (optional) Public base URL for post-deploy probe (e.g. https://docs.example.com)
  SKIP_BUILD    (optional) Set to 1 to skip scripts/build.py and scripts/check.py
  DRY_RUN       (optional) Set to 1 to preview rsync changes without writing remotely

Example `.env.deploy.local`:
  DEPLOY_HOST=your-ssh-host
  DEPLOY_DIR=/var/www/ai-diy
  DEPLOY_OWNER=www-data:www-data
  DEPLOY_URL=https://docs.example.com
EOF
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    --dry-run)
      DRY_RUN=1
      ;;
    --skip-build)
      SKIP_BUILD=1
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
  shift
done

if [ -z "${DEPLOY_HOST}" ] || [ -z "${DEPLOY_DIR}" ]; then
  echo "Error: DEPLOY_HOST and DEPLOY_DIR must be configured via environment variables or .env.deploy.local." >&2
  echo "" >&2
  usage >&2
  exit 1
fi

# Safety guard: refuse unsafe remote targets before running rsync --delete
case "${DEPLOY_DIR}" in
  ""|"/"|"/var"|"/var/www"|"/var/www/"|*".."*)
    echo "Refusing unsafe DEPLOY_DIR: '${DEPLOY_DIR}'" >&2
    exit 1
    ;;
  /*/*)
    DEPLOY_DIR="${DEPLOY_DIR%/}"
    ;;
  *)
    echo "Refusing non-absolute or top-level DEPLOY_DIR: '${DEPLOY_DIR}'" >&2
    exit 1
    ;;
esac

if [ "${SKIP_BUILD}" != "1" ]; then
  echo "[1/4] Building and validating static site..."
  python3 scripts/build.py
  python3 scripts/check.py
else
  echo "[1/4] Skipping build/check (SKIP_BUILD=1)..."
fi

for required in index.html read/12-llm.html assets/style.css assets/search-index.js; do
  if [ ! -f "${required}" ]; then
    echo "Missing required deliverable: ${required}" >&2
    exit 1
  fi
done

echo "[2/4] Staging static whitelist (index.html, read/, assets/)..."
STAGE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/ai-diy-deploy.XXXXXX")"
trap 'rm -rf "${STAGE_DIR}"' EXIT

cp -p index.html "${STAGE_DIR}/index.html"
rsync -a --exclude='.*' read/ "${STAGE_DIR}/read/"
rsync -a --exclude='.*' assets/ "${STAGE_DIR}/assets/"

find "${STAGE_DIR}" -type d -exec chmod 755 {} +
find "${STAGE_DIR}" -type f -exec chmod 644 {} +

FILE_COUNT="$(find "${STAGE_DIR}" -type f | wc -l | tr -d ' ')"
STAGE_SIZE="$(du -sh "${STAGE_DIR}" | awk '{print $1}')"
echo "Staged ${FILE_COUNT} files (${STAGE_SIZE})."

if [ "${DRY_RUN}" = "1" ]; then
  echo "[3/4] Dry-run rsync to ${DEPLOY_HOST}:${DEPLOY_DIR}/..."
  rsync -az --delete --delay-updates --dry-run --itemize-changes "${STAGE_DIR}/" "${DEPLOY_HOST}:${DEPLOY_DIR}/"
  echo "[4/4] Dry-run complete (remote untouched)."
  exit 0
fi

echo "[3/4] Syncing to ${DEPLOY_HOST}:${DEPLOY_DIR}/..."
rsync -az --delete --delay-updates "${STAGE_DIR}/" "${DEPLOY_HOST}:${DEPLOY_DIR}/"
if [ -n "${DEPLOY_OWNER}" ]; then
  ssh "${DEPLOY_HOST}" "chown -R '${DEPLOY_OWNER}' '${DEPLOY_DIR}' && find '${DEPLOY_DIR}' -type d -exec chmod 755 {} + && find '${DEPLOY_DIR}' -type f -exec chmod 644 {} +"
else
  ssh "${DEPLOY_HOST}" "find '${DEPLOY_DIR}' -type d -exec chmod 755 {} + && find '${DEPLOY_DIR}' -type f -exec chmod 644 {} +"
fi

if [ -n "${DEPLOY_URL}" ]; then
  echo "[4/4] Verifying live endpoints at ${DEPLOY_URL}..."
  BASE_URL="${DEPLOY_URL%/}"
  for path in "/" "/read/12-llm.html" "/assets/style.css" "/assets/search-index.js"; do
    url="${BASE_URL}${path}"
    headers="$(curl -fsSI --max-time 15 -H 'Accept-Encoding: gzip' "${url}" | tr -d '\r')"
    status="$(printf '%s\n' "${headers}" | head -n 1)"
    ctype="$(printf '%s\n' "${headers}" | grep -i '^content-type:' | head -n 1 || true)"
    ccache="$(printf '%s\n' "${headers}" | grep -i '^cache-control:' | head -n 1 || true)"
    cenc="$(printf '%s\n' "${headers}" | grep -i '^content-encoding:' | head -n 1 || true)"
    echo "  OK  ${url} -> ${status} | ${ctype:-no-ctype} | ${ccache:-no-cache-hdr} | ${cenc:-plain}"
  done
  echo "Deployed -> ${BASE_URL}/"
else
  echo "[4/4] Skipping HTTP smoke check (DEPLOY_URL not set)."
  echo "Deployed -> ${DEPLOY_HOST}:${DEPLOY_DIR}/"
fi
