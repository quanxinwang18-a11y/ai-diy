# 外链检查记录

对重构后全站 460 个不同的外部地址（覆盖 32 篇原始索引与跨篇公共目录）做了 HTTP GET 检查，允许跟随重定向并对失败项作了重试与 `curl` 复检。436 个返回 HTTP 200，18 个在当前网络下连接或 TLS 握手失败（主要集中在部分海外高校与政府站点），5 个返回 HTTP 403，1 个返回 HTTP 400（站点对非浏览器客户端限制），0 个返回 HTTP 429，0 个返回 HTTP 404。

以下 24 个地址保留供复查。这些状态只反映本次检查所在的网络与客户端环境。网页返回成功仍可能需要登录、课程权限或另行申请权重。自动检查没有验证完整播放、下载、在线评分及实验能否运行。

本次原始索引重构中，已将原 690 个外部地址中的大量单讲、分章 PDF/ZIP 及 commit 碎片合并为稳定官方主入口，并将此前核查发现的失效地址（如 `probml.github.io/book1/` 404）更正为实测 200 的官方有效页面（`https://probml.github.io/pml-book/book1.html`），同时将全部 119 条 arXiv 链接与官方 arXiv API 逐一核对标题一致。

| 位置 | 资料 | 自动检查结果 |
| --- | --- | --- |
| 01 | [MIT 18.06 · Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) | 连接或 TLS 握手失败 |
| 01 | [MIT 6.006 · Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) | 连接或 TLS 握手失败 |
| 01 | [Operating Systems: Three Easy Pieces (OSTEP)](https://pages.cs.wisc.edu/~remzi/OSTEP/) | 连接或 TLS 握手失败 |
| 02 | [Artificial Intelligence: A Modern Approach (AIMA 4e)](https://aima.cs.berkeley.edu/) | 连接或 TLS 握手失败 |
| 02 | [UC Berkeley CS188 · Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/) | 连接或 TLS 握手失败 |
| 02 | [CMU 10-708 · Probabilistic Graphical Models](https://www.cs.cmu.edu/~epxing/Class/10708-20/) | 连接或 TLS 握手失败 |
| 05 | [UC Berkeley CS285 · Deep Reinforcement Learning](https://rail.eecs.berkeley.edu/deeprlcourse/) | 连接或 TLS 握手失败 |
| 06 | [MIT · Introduction to Data-Centric AI](https://dcai.csail.mit.edu/) | 连接或 TLS 握手失败 |
| 10 | [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/) | 连接或 TLS 握手失败 |
| 10 | [Stanford MS&E 233 · Game Theory, Data Science and AI](https://web.stanford.edu/class/msande233/) | 拒绝访问或需验证（403） |
| 10、30 | [Networks, Crowds, and Markets](https://www.cs.cornell.edu/home/kleinber/networks-book/) | 连接或 TLS 握手失败 |
| 14 | [MIT 6.S184 · Generative AI with Stochastic Differential Equations](https://diffusion.csail.mit.edu/) | 连接或 TLS 握手失败 |
| 24 | [NIST AI Risk Management Framework (AI RMF)](https://www.nist.gov/itl/ai-risk-management-framework) | 连接或 TLS 握手失败 |
| 25 | [GOV.UK · Using Moderated Usability Testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) | 连接或 TLS 握手失败 |
| 25 | [W3C · WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) | 拒绝访问或需验证（403） |
| 26 | [MIT 6.4210 · Robotic Manipulation](https://manipulation.mit.edu/) | 连接或 TLS 握手失败 |
| 26 | [Modern Robotics: Mechanics, Planning, and Control](https://modernrobotics.northwestern.edu/) | 连接或 TLS 握手失败 |
| 26 | [MIT 6.8210 · Underactuated Robotics](https://underactuated.mit.edu/) | 连接或 TLS 握手失败 |
| 27 | [MIT 6.5940 · TinyML and Efficient Deep Learning](https://efficientml.ai/) | 重定向至 hanlab.mit.edu 后握手失败 |
| 29 | [MIT 6.S897 · Machine Learning for Healthcare](https://ocw.mit.edu/courses/6-s897-machine-learning-for-healthcare-spring-2019/) | 连接或 TLS 握手失败 |
| 30 | [IEA · Energy and AI](https://www.iea.org/reports/energy-and-ai) | 拒绝访问或需验证（403） |
| 30 | [OECD · Competition in AI Infrastructure](https://www.oecd.org/en/publications/competition-in-artificial-intelligence-infrastructure_623d1874-en.html) | 拒绝访问或需验证（403） |
| 32 | [S. Keshav · How to Read a Paper](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf) | 拒绝访问或需验证（403） |
| 导读或附录 | [Meta AI Research (FAIR)](https://ai.meta.com/research/) | 非浏览器客户端限制（400） |
