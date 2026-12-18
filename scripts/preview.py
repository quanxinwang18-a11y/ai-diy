"""Local static preview with enough backlog for parallel browser requests."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128


if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parents[1]))
    with PreviewServer(("127.0.0.1", 8123), handler) as server:
        print("AI DIY  http://127.0.0.1:8123/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
