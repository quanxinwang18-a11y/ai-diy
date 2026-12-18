<a id="top"></a>

# AI 全领域学习资源目录

8 个板块 · 47 个专题 · 167 个不同的资源链接。涵盖基础理论、模型、系统、应用、评估与产业研究。同一门课跨专题出现时，阅读范围也会变化。

## 从哪里开始

按编号通读时，先读各节的第一份资料，把概念串起来。第二遍补论文、课程和官方文档。第三遍做小练习，合上材料复述自测题。已有基础的专题可以直接从自测开始。

**完整目录**　[A 人工智能与数学基础](#group-a)　[B 大语言模型与后训练](#group-b)　[C 数据、算力与推理系统](#group-c)　[D 预测、搜索、推荐与知识系统](#group-d)　[E 大模型应用与 Agent](#group-e)　[F 多模态、机器人与科学计算](#group-f)　[G 平台、质量、安全与生产工程](#group-g)　[H 人、产品、实验与产业研究](#group-h)

**沿着一条线看懂 LLM 和推理服务**　如果已能解释矩阵运算和神经网络，可以从下面这条线读起。

[07 自然语言处理与分词](#s07) → [08 Transformer 与自回归生成](#s08) → [09 预训练、模型架构与规模规律](#s09) → [15 GPU、显存、带宽与算子](#s15) → [17 LLM 推理原理与性能指标](#s17) → [18 vLLM 与高并发服务](#s18) → [19 SGLang、结构化生成与服务架构](#s19) → [20 量化、解码加速与端侧部署](#s20)

**同一知识的不同入口**

| 想弄清的现象 | 关联专题 |
|---|---|
| 同样的文字如何从 token 变成一次工具调用 | [07 自然语言处理与分词](#s07) · [08 Transformer 与自回归生成](#s08) · [26 提示、输出约束与工具调用](#s26) · [27 Agent Loop 与工作流编排](#s27) · [29 MCP、Skills 与宿主生态](#s29) |
| 大模型怎样从训练语料中学习，再接受反馈 | [14 数据工程与训练语料](#s14) · [09 预训练、模型架构与规模规律](#s09) · [10 指令微调与参数高效适配](#s10) · [11 强化学习与序贯行为](#s11) · [12 偏好对齐、推理模型与强化学习后训练](#s12) |
| 为什么长文输入变慢，前缀缓存又为什么有用 | [08 Transformer 与自回归生成](#s08) · [15 GPU、显存、带宽与算子](#s15) · [17 LLM 推理原理与性能指标](#s17) · [18 vLLM 与高并发服务](#s18) · [19 SGLang、结构化生成与服务架构](#s19) |
| 一张图如何变成一段描述，或者反向生成视频 | [31 计算机视觉与文档智能](#s31) · [33 视觉语言模型与跨模态理解](#s33) · [34 图像生成、扩散与可控编辑](#s34) · [35 视频生成、时空表示与评价](#s35) |
| 检索相关、答案正确、任务完成与使用者受益之间的区别 | [22 全文检索、向量索引与重排](#s22) · [23 RAG、知识库与结构化查询](#s23) · [40 模型、检索与 Agent 评估](#s40) · [43 人机交互与 AI 产品研究](#s43) · [44 因果推断、A/B 测试与行为数据](#s44) |

**资源说明**　“中 / 英”标注主要阅读语言，部分中文页含英文示例。每节按推荐学习顺序排列。章节会随教材修订变化，请结合主题名称定位。课程主页、论文、代码仓库与产品文档均链接到外部网站，部分课程需注册。目录本身可以离线阅读。

**实验条件**　手算、读图、读代码和网页交互可以先完成。真正训练模型、运行推理引擎或压测通常还要相应的软硬件。涉及在线模型的示例可能产生费用，也可以只用公开样例追踪数据变化。

**范围**　按人工智能主要知识分支组织，语言模型与推理系统拆得更细。工业、医疗、金融等行业的专业知识，机器人硬件和科学计算的具体学科可在通识之后单独拓展。

<a id="group-a"></a>

## A　人工智能与数学基础

先认识各种学习方法，再看一个模型如何从数据中学到参数。

[01 人工智能全景与经典 AI](#s01) · [02 线性代数、微积分与优化](#s02) · [03 概率、统计与不确定性](#s03) · [04 Python、数组、张量与自动微分](#s04) · [05 经典机器学习与泛化](#s05) · [06 神经网络与深度学习](#s06)

<a id="s01"></a>

### 01　人工智能全景与经典 AI

**前置**　可直接开始

**知识顺序**　状态空间 → 搜索与规划 → 知识表示与逻辑 → 不确定性 → 从数据学习

1. [Elements of AI](https://www.elementsofai.com/) （英）　先学 What is AI、AI problem solving 和 Real world AI，做不需写代码的练习。
2. [Harvard CS50 AI](https://cs50.harvard.edu/ai/) （英）　看 Search、Knowledge 和 Uncertainty 三讲，先跟图理解搜索树和条件概率。
3. [Google OR-Tools](https://developers.google.com/optimization?hl=zh-cn) （中）　打开路径规划或排班示例，找出变量、目标函数和必须满足的约束。

**小练习**　画一张迷宫图，分别描述穷举、启发式搜索和从历史路径学习各自需要什么信息。

**自测**　用同一个迷宫解释搜索与学习有什么区别？

[回到本板块](#group-a) · [总目录](#top)

<a id="s02"></a>

### 02　线性代数、微积分与优化

**前置**　可直接开始

**知识顺序**　向量与点积 → 矩阵变换 → 导数和链式法则 → 梯度下降 → 特征值与降维

1. [动手学深度学习](https://zh.d2l.ai/chapter_preliminaries/linear-algebra.html) （中）　从“线性代数”接着读微积分与自动微分，只跟一个样例算到梯度。
2. [Mathematics for Machine Learning](https://mml-book.github.io/) （英）　选第 2、3、5、7 章，依次补线性代数、解析几何、向量微积分与连续优化。
3. [3Blue1Brown 线性变换](https://www.3blue1brown.com/lessons/linear-transformations) （英）　跟着动画看矩阵如何改变基向量，暂停后自己画一次。

**小练习**　用两支二维向量手算点积，再把其中一支旋转，观察相似度。

**自测**　为什么点积能表示匹配程度？梯度为何与更新方向有关？

[回到本板块](#group-a) · [总目录](#top)

<a id="s03"></a>

### 03　概率、统计与不确定性

**前置**　[02 线性代数、微积分与优化](#s02)

**知识顺序**　条件概率 → 分布与期望 → 抽样和估计 → 假设检验 → 置信区间

1. [OpenIntro Statistics](https://www.openintro.org/book/os/) （英）　读 Probability、Distributions 和 Foundations for inference，跟一个调查例子。
2. [Mathematics for Machine Learning](https://mml-book.github.io/) （英）　第 6 章，补联合分布、条件分布、贝叶斯规则和期望的数学表示。
3. [Think Stats 3e](https://allendowney.github.io/ThinkStats/) （英）　在书中找概率分布、抽样和假设检验的 Python 笔记本，改变样本量。

**小练习**　用一千个样本构造稀有事件，按给定误报率和检出率填一个二乘二表。

**自测**　检出率很高时，一条告警为什么仍可能大概率误报？

[回到本板块](#group-a) · [总目录](#top)

<a id="s04"></a>

### 04　Python、数组、张量与自动微分

**前置**　[02 线性代数、微积分与优化](#s02)

**知识顺序**　容器与迭代 → 数组形状 → 广播与矩阵乘法 → 计算图 → 反向传播

1. [Python 官方教程](https://docs.python.org/zh-cn/3/tutorial/) （中）　有后端基础可以只查数据结构、函数、模块、迭代器和异常处理。
2. [NumPy 入门](https://numpy.org/doc/stable/user/absolute_beginners.html) （英）　对照数组索引、形状、广播和矩阵运算，弄清逐元素乘积与矩阵乘积。
3. [PyTorch Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) （英）　依次走 Tensors、Autograd、Optimization Loop。先看输出，再改一次学习率。

**小练习**　读一个训练循环，在旁边写出每个张量的形状以及梯度存在哪里。

**自测**　张量的批次维、序列维和特征维各代表什么？

[回到本板块](#group-a) · [总目录](#top)

<a id="s05"></a>

### 05　经典机器学习与泛化

**前置**　[03 概率、统计与不确定性](#s03) · [04 Python、数组、张量与自动微分](#s04)

**知识顺序**　回归与分类 → 特征工程 → 树和集成 → 聚类与降维 → 过拟合、正则化与交叉验证

1. [Google 机器学习速成课](https://developers.google.com/machine-learning/crash-course?hl=zh-cn) （中）　从线性回归、分类、数值特征和过拟合模块入门。
2. [An Introduction to Statistical Learning](https://www.statlearning.com/) （英）　选 Python 版第 2、4、5、8、12 章，覆盖分类、重采样、树与无监督学习。
3. [scikit-learn 用户指南](https://scikit-learn.org/stable/user_guide.html) （英）　查决策树、聚类、模型选择和常见陷阱，复用其中一个小数据集。

**小练习**　用同一批样本比较简单线性模型和决策树的训练误差、验证误差。

**自测**　训练误差继续下降，验证误差为什么会反弹？

[回到本板块](#group-a) · [总目录](#top)

<a id="s06"></a>

### 06　神经网络与深度学习

**前置**　[04 Python、数组、张量与自动微分](#s04) · [05 经典机器学习与泛化](#s05)

**知识顺序**　神经元 → 多层感知机 → 损失函数 → 反向传播 → 优化器、归一化和正则化

1. [动手学深度学习](https://zh.d2l.ai/) （中）　顺读线性模型、多层感知机、过拟合和优化相关小节，跟同一套 PyTorch 示例。
2. [3Blue1Brown 神经网络动画](https://www.youtube.com/watch?v=aircAruvnKk) （英）　从第一个手写数字示例跟到梯度下降与反向传播，观察每层输出。
3. [Karpathy Neural Networks Zero to Hero](https://karpathy.ai/zero-to-hero.html) （英）　从 micrograd 开始，理解值、计算图和局部导数的关系。
4. [TensorFlow Playground](https://playground.tensorflow.org/) （英）　选择环形或螺旋数据，逐次只改一个参数，无需本地安装。

**小练习**　在交互页面切换噪声、隐藏层和学习率，记录分类边界如何变化。

**自测**　非线性激活起什么作用？反向传播和优化器各做什么？

[回到本板块](#group-a) · [总目录](#top)

<a id="group-b"></a>

## B　大语言模型与后训练

跟踪一段文本如何进入模型、形成预测，再理解训练怎样改变模型行为。

[07 自然语言处理与分词](#s07) · [08 Transformer 与自回归生成](#s08) · [09 预训练、模型架构与规模规律](#s09) · [10 指令微调与参数高效适配](#s10) · [11 强化学习与序贯行为](#s11) · [12 偏好对齐、推理模型与强化学习后训练](#s12) · [13 模型可解释性与内部表征](#s13)

<a id="s07"></a>

### 07　自然语言处理与分词

**前置**　[06 神经网络与深度学习](#s06)

**知识顺序**　文本清洗 → 语言模型 → BPE 和子词 → 词嵌入 → 上下文表示 → 聊天模板

1. [Happy-LLM](https://github.com/datawhalechina/happy-llm) （中）　第 1 章读 NLP 及文本表示，第 3 章对比三类预训练语言模型。
2. [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) （英）　在目录找分词、n-gram、向量语义和语言建模，先看例子和图。
3. [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/zh-CN/chapter1/1) （中）　从第 1、2 章认识模型与分词器，再查第 6 章的子词算法。
4. [Transformers Chat Templates](https://huggingface.co/docs/transformers/chat_templating) （英）　沿示例对照 messages、角色控制符、结束符和生成提示。

**小练习**　用分词器观察中文、英文、代码和特殊标记的切分，再查看一段消息渲染后的实际输入。

**自测**　一个词、一个字符和一个 Token 为什么没有固定换算比例？

[回到本板块](#group-b) · [总目录](#top)

<a id="s08"></a>

### 08　Transformer 与自回归生成

**前置**　[07 自然语言处理与分词](#s07)

**知识顺序**　Q/K/V → 注意力与因果掩码 → 残差和前馈层 → 位置编码 → Logits、温度与采样

1. [Happy-LLM 第2章](https://github.com/datawhalechina/happy-llm/tree/main/docs/chapter2) （中）　先读注意力和完整 Transformer，再回看第 3 章的 Decoder-only。
2. [3Blue1Brown Transformer 动画](https://www.youtube.com/watch?v=wjZofJX0v4M) （英）　从深度学习系列第 5 集接着看第 6 集，观察单词的表示怎样依赖周围的词。
3. [Attention Is All You Need](https://arxiv.org/abs/1706.03762) （英）　先读图 1、图 2 和第 3 节，注意原论文采用编码器和解码器。
4. [Transformer Explainer](https://poloclub.github.io/transformer-explainer/) （英）　展开注意力矩阵和预测分布，观察一个词元如何产生。
5. [LLM Visualization](https://bbycroft.net/llm) （英）　走一遍小型 GPT 前向计算，把矩阵位置与模型层对应起来。

**小练习**　把一句话送进交互图，追踪最后一个位置的向量，分别改变温度、Top-k 和 Top-p。

**自测**　改变温度和改变模型权重，会分别影响生成过程中的哪一步？

[回到本板块](#group-b) · [总目录](#top)

<a id="s09"></a>

### 09　预训练、模型架构与规模规律

**前置**　[08 Transformer 与自回归生成](#s08)

**知识顺序**　语料和词表 → 预测目标 → 训练循环 → Dense 与 MoE → 位置编码、GQA → Scaling Laws

1. [赵鑫等《大语言模型》](https://llmbook-zh.github.io/) （中）　从预训练、模型架构和规模扩展主题开始，按关键词找对应小节。
2. [Llama 2 技术报告](https://arxiv.org/abs/2307.09288) （英）　从架构表找注意力头与 GQA，对照原始 Transformer 的注意力结构。
3. [Stanford CS336 2025](https://cs336.stanford.edu/spring2025/) （英）　读 Basics 和 Scaling 作业说明、架构与规模规律课程讲义，先看实验要求。
4. [LLMs from Scratch](https://github.com/rasbt/LLMs-from-scratch) （英）　第 2 至 5 章依次看文本、注意力、GPT 结构和预训练的笔记本。
5. [Hugging Face 混合专家模型详解](https://huggingface.co/blog/zh/moe) （中）　读路由、稀疏激活与负载均衡，对照总参数和激活参数的含义。
6. [2 OLMo 2 Furious](https://arxiv.org/abs/2501.00656) （英）　沿技术报告梳理训练阶段、数据构成和消融表，作为一次论文精读。

**小练习**　选两张开源模型配置表，标注层数、隐藏维度、注意力头、KV 头、词表和激活参数。

**自测**　为什么模型总参数量、每个 Token 参与计算的参数量和训练语料量是不同的数字？

[回到本板块](#group-b) · [总目录](#top)

<a id="s10"></a>

### 10　指令微调与参数高效适配

**前置**　[09 预训练、模型架构与规模规律](#s09)

**知识顺序**　基础模型 → 指令数据 → 监督微调 SFT → 全量更新与 LoRA → QLoRA 和适配器

1. [Happy-LLM 第6章](https://github.com/datawhalechina/happy-llm/tree/main/docs/chapter6) （中）　顺读 6.1 预训练、6.2 监督微调和 6.3 高效微调，注意损失计算的区别。
2. [LoRA 原论文](https://arxiv.org/abs/2106.09685) （英）　看图 1 和方法节，分清低秩矩阵、可训练参数与原始权重。
3. [LLaMA-Factory 文档](https://llamafactory.readthedocs.io/zh-cn/latest/) （中）　从数据准备和训练示例读起，比较基座模型、数据集、模板和微调方式配置。
4. [Hugging Face TRL](https://huggingface.co/docs/trl/peft_integration) （英）　对照 PEFT Integration 的 SFT with LoRA 示例，读懂参数即可。

**小练习**　查看一条训练样本、一次训练配置和一段推理模板，标注哪些 Token 参与损失计算。

**自测**　冻结大部分权重时，LoRA 通过什么参数改变模型输出？

[回到本板块](#group-b) · [总目录](#top)

<a id="s11"></a>

### 11　强化学习与序贯行为

**前置**　[03 概率、统计与不确定性](#s03) · [06 神经网络与深度学习](#s06)

**知识顺序**　状态、动作与奖励 → MDP → 价值函数 → Q-learning → 策略梯度 → PPO

1. [蘑菇书 EasyRL](https://github.com/datawhalechina/easy-rl) （中）　第 1、2 章打底，第 3 章看表格方法，第 4、5 章进入策略梯度和 PPO。
2. [OpenAI Spinning Up](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) （英）　阅读 Part 1 的轨迹、回报和价值函数，旧版库的安装部分可以跳过。
3. [EasyRL 配套代码](https://datawhalechina.github.io/easy-rl/) （中）　跟第 2 章的值迭代和第 3 章的 Q-learning，手工追一次数值更新。

**小练习**　在小型网格中给终点和中间步骤不同奖励，手算两条路径的折扣回报。

**自测**　即时奖励和长期回报如何影响同一步动作？

[回到本板块](#group-b) · [总目录](#top)

<a id="s12"></a>

### 12　偏好对齐、推理模型与强化学习后训练

**前置**　[10 指令微调与参数高效适配](#s10) · [11 强化学习与序贯行为](#s11)

**知识顺序**　偏好数据 → 奖励模型 → RLHF、DPO → GRPO 与可验证奖励 → 推理时计算与蒸馏

1. [Nathan Lambert RLHF Book](https://rlhfbook.com/) （英）　依次读指令微调、奖励建模、策略优化与直接偏好优化，按目录核对各自输入。
2. [DeepSeek-R1 技术报告](https://arxiv.org/abs/2501.12948) （英）　梳理 R1-Zero、冷启动数据、多阶段训练与蒸馏的关系。
3. [Happy-LLM 第8章](https://github.com/datawhalechina/happy-llm/tree/main/docs/chapter8) （中）　看 Agentic RL 的训练环境和工具反馈示例。
4. [TRL GRPO Trainer](https://huggingface.co/docs/trl/grpo_trainer) （英）　跟着算法说明找一组候选回答、奖励和相对优势值。

**小练习**　从一道可自动验证的题出发，分别画出示范答案、成对偏好和验证结果怎样进入训练。

**自测**　DPO 的训练样本与 GRPO 的在线采样有什么区别？多次采样如何影响总计算量？

[回到本板块](#group-b) · [总目录](#top)

<a id="s13"></a>

### 13　模型可解释性与内部表征

**前置**　[06 神经网络与深度学习](#s06) · [08 Transformer 与自回归生成](#s08)

**知识顺序**　特征贡献 → 局部解释 → 干预与消融 → Transformer 电路 → 稀疏特征

1. [Interpretable Machine Learning](https://christophm.github.io/interpretable-ml-book/) （英）　从特征重要性、局部解释和 Shapley 值读起，区分全局与局部解释。
2. [Anthropic Mapping the Mind](https://www.anthropic.com/research/mapping-mind-language-model) （英）　阅读特征提取、示例和干预部分，留意作者说明的局限。
3. [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html) （英）　先读概览和单层注意力模型的图，再尝试推导其中一条信息路径。

**小练习**　选一个输入，分别画出“观察哪些单元激活”和“干预后输出变化”的实验。

**自测**　一组神经元与概念同时出现，是否足以证明它们导致了回答？

[回到本板块](#group-b) · [总目录](#top)

<a id="group-c"></a>

## C　数据、算力与推理系统

把数据流、计算流和请求流分开看，再把它们放回同一个模型生命周期。

[14 数据工程与训练语料](#s14) · [15 GPU、显存、带宽与算子](#s15) · [16 分布式训练与训练集群](#s16) · [17 LLM 推理原理与性能指标](#s17) · [18 vLLM 与高并发服务](#s18) · [19 SGLang、结构化生成与服务架构](#s19) · [20 量化、解码加速与端侧部署](#s20)

<a id="s14"></a>

### 14　数据工程与训练语料

**前置**　[04 Python、数组、张量与自动微分](#s04) · [05 经典机器学习与泛化](#s05)

**知识顺序**　数据库与批流处理 → 特征和样本 → 清洗、去重、过滤 → 标注与合成数据 → 切分和版本

1. [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) （英）　从数据摄取、编排、数据仓库、批处理与流处理模块看一遍数据流。
2. [Hugging Face FineWeb](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1) （英）　对照作者的过滤、去重和消融实验，学习语料构造。
3. [CS336 Assignment 4 Data](https://cs336.stanford.edu/spring2025/) （英）　读数据作业，按顺序列出原始网页到预训练样本的处理步骤。
4. [Datasheets for Datasets](https://arxiv.org/abs/1803.09010) （英）　读数据构成、采集、处理与维护问题清单，用一个公开数据集练习。

**小练习**　从十条含重复与缺失的数据做起，按记录随机切分和按实体切分各一次，观察泄漏。

**自测**　线上特征、预训练语料、指令样本和独立测试集有什么不同？

[回到本板块](#group-c) · [总目录](#top)

<a id="s15"></a>

### 15　GPU、显存、带宽与算子

**前置**　[06 神经网络与深度学习](#s06)

**知识顺序**　CPU、GPU 与加速器 → 存储层次 → 并行计算 → Roofline → 混合精度与算子融合

1. [Making Deep Learning Go Brrrr](https://horace.io/brrr_intro.html) （英）　先看计算、带宽和开销三部分，用一张图记忆不同瓶颈。
2. [How to Scale Your Model](https://jax-ml.github.io/scaling-book/roofline/) （英）　从 All About Rooflines 读起，注意书中 TPU 示例与 GPU 硬件的差异。
3. [Triton Tutorials](https://triton-lang.org/main/getting-started/tutorials/index.html) （英）　并排读 Vector Addition 和 Matrix Multiplication，画线程块处理的数据区域。
4. [CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/) （英）　查线程层次、内存层次及同步，用于补概念。

**小练习**　估算一个矩阵乘法的浮点运算数与读写字节数，观察批量改变后的差异。

**自测**　计算单元很空闲时，内存带宽为什么仍可能饱和？

[回到本板块](#group-c) · [总目录](#top)

<a id="s16"></a>

### 16　分布式训练与训练集群

**前置**　[09 预训练、模型架构与规模规律](#s09) · [15 GPU、显存、带宽与算子](#s15)

**知识顺序**　显存账目 → 数据、张量、流水线与专家并行 → 梯度同步 → 分片、重计算与容错

1. [The Ultra-Scale Playbook](https://huggingface.co/spaces/nanotron/ultrascale-playbook) （英）　先按配图建立四种并行的直觉，再看混合并行。
2. [PyTorch Distributed Overview](https://docs.pytorch.org/tutorials/beginner/dist_overview.html) （英）　从 DDP 到 FSDP，辨认通信、复制与分片发生的位置。
3. [CS336 Assignment 2 Systems](https://cs336.stanford.edu/spring2025/) （英）　拆读性能测量、Attention 优化与分布式训练三部分，不必先租多卡。

**小练习**　把一个四层网络放在两块卡上，分别画切样本、切矩阵和切层三种方式。

**自测**　每种方式在哪一步要通信？权重、梯度和优化器状态分别放在哪里？

[回到本板块](#group-c) · [总目录](#top)

<a id="s17"></a>

### 17　LLM 推理原理与性能指标

**前置**　[08 Transformer 与自回归生成](#s08) · [15 GPU、显存、带宽与算子](#s15)

**知识顺序**　Prefill 与 Decode → KV Cache → 批处理 → 排队 → TTFT、TPOT、吞吐与尾延迟

1. [NVIDIA Inference Optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) （英）　读推理阶段、缓存内存和批处理，画一次请求的时间线。
2. [Hugging Face KV Cache Quantization](https://huggingface.co/blog/kv-cache-quantization) （英）　看每 Token 缓存的估算式与量化前后对比，区分缓存精度与权重精度。
3. [vLLM Benchmark CLI](https://docs.vllm.ai/en/stable/benchmarking/cli/) （英）　直接查延迟指标定义和结果字段，区分首 Token、相邻输出间隔和平均输出耗时。

**小练习**　按层数、KV 头数、头维度、缓存精度和序列长度，估算一条请求的缓存大小。

**自测**　输入很长和输出很长，分别主要增加了哪段时间？首 Token 延迟包含什么？

[回到本板块](#group-c) · [总目录](#top)

<a id="s18"></a>

### 18　vLLM 与高并发服务

**前置**　[17 LLM 推理原理与性能指标](#s17)

**知识顺序**　请求进入 → 调度和连续批处理 → PagedAttention → 前缀复用 → 基准测试

1. [vLLM Quickstart](https://docs.vllm.ai/en/stable/getting_started/quickstart/) （英）　从离线推理读到兼容 API 服务，看同一模型对外的两种接口。
2. [PagedAttention 论文](https://arxiv.org/abs/2309.06180) （英）　读显存浪费示意图、块表映射和调度实验，区分论文原型和当前实现。
3. [Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) （英）　读示例、命中率与适用限制，比较两条消息的 Token 前缀。
4. [vLLM Benchmark CLI](https://docs.vllm.ai/en/stable/benchmarking/cli/) （英）　有兼容环境时用 bench serve 对比并发量，保留输入长度、输出长度和时延分布。

**小练习**　对一批共享长前缀的请求，画出冷缓存、热缓存和每次修改前缀三种情况。

**自测**　分页管理和前缀复用分别节省什么？为什么生成很长时首字加快但总耗时变化不大？

[回到本板块](#group-c) · [总目录](#top)

<a id="s19"></a>

### 19　SGLang、结构化生成与服务架构

**前置**　[17 LLM 推理原理与性能指标](#s17) · [18 vLLM 与高并发服务](#s18)

**知识顺序**　多次模型调用 → RadixAttention → 共享前缀树 → 约束生成 → 多副本路由、预填充与解码分离

1. [SGLang 官方文档](https://docs.sglang.io/) （英）　先看 Quickstart，再在目录里查缓存、结构化输出和服务部署。
2. [SGLang 团队学习材料](https://github.com/sgl-project/sgl-learning-materials) （英）　在材料索引中按缓存、调度、并行或服务架构选一份讲解，配合原论文看图。
3. [SGLang 原论文](https://arxiv.org/abs/2312.07104) （英）　聚焦结构化语言模型程序、RadixAttention 的示意图以及评测工作负载。
4. [GenAI Bench Traffic Scenarios](https://sgl-project.github.io/genai-bench/user-guide/scenario-definition/) （英）　用共享前缀和输入输出长度构造相同负载，读懂对比两个引擎的必要条件。
5. [NVIDIA Dynamo](https://docs.nvidia.com/dynamo/latest/) （英）　架构部分查请求路由、KV 缓存和分离式推理，区分引擎内部与跨实例调度。

**小练习**　把三个相似提示画成前缀树，再把请求发到不同副本，标出理论上可以复用的部分。

**自测**　前缀树、输出语法约束、缓存感知路由各解决哪一类问题？

[回到本板块](#group-c) · [总目录](#top)

<a id="s20"></a>

### 20　量化、解码加速与端侧部署

**前置**　[17 LLM 推理原理与性能指标](#s17)

**知识顺序**　低比特权重与激活 → KV 量化 → 投机解码 → 算子支持 → CPU、GPU、NPU 与端侧运行时

1. [Transformers Quantization Overview](https://huggingface.co/docs/transformers/quantization/overview) （英）　对照量化方法、支持的精度与运行硬件。
2. [How to Scale Your Model](https://jax-ml.github.io/scaling-book/) （英）　在推理章节找自回归生成、内存瓶颈和加速方法。
3. [Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192) （英）　看小模型起草、大模型并行验证的流程和接受率。
4. [llama.cpp](https://github.com/ggml-org/llama.cpp) （英）　读 GGUF、量化模型、CPU 与 GPU 混合运行和本地推理示例。
5. [ExecuTorch](https://docs.pytorch.org/executorch/stable/) （英）　从模型导出、设备后端和运行时三个环节看移动端部署。

**小练习**　分别计算一份权重在 16、8、4 位下的理想体积，再列出尚未计入的内存开销。

**自测**　模型文件体积减半，为什么运行峰值显存和实际速度可能没有同比变化？

[回到本板块](#group-c) · [总目录](#top)

<a id="group-d"></a>

## D　预测、搜索、推荐与知识系统

从结构化数据的预测走到非结构化内容的匹配、排序和生成。

[21 时序预测、异常检测与运筹优化](#s21) · [22 全文检索、向量索引与重排](#s22) · [23 RAG、知识库与结构化查询](#s23) · [24 推荐系统、广告与个性化排序](#s24) · [25 图学习、知识图谱与 GraphRAG](#s25)

<a id="s21"></a>

### 21　时序预测、异常检测与运筹优化

**前置**　[05 经典机器学习与泛化](#s05)

**知识顺序**　趋势和季节 → 时间切分 → 预测区间 → 异常分数 → 目标、变量与约束

1. [预测：方法与实践](https://otexts.com/fpp3cn/) （中）　第 2、3、5 章学图形、分解和基线，第 8、9 章读指数平滑与 ARIMA。
2. [scikit-learn](https://scikit-learn.org/stable/user_guide.html) （英）　在用户指南找 Novelty and Outlier Detection，比较新奇检测与离群点检测。
3. [OR-Tools 示例](https://developers.google.com/optimization?hl=zh-cn) （中）　选人员排班或路线规划，手列一个极小实例的可行解。

**小练习**　画一周客流，按时间切出最后一天，用昨天同一时刻的值做基线，再把预测映射成排班需求。

**自测**　随机打散时序数据会产生什么问题？预测值和排班结果分别如何得到？

[回到本板块](#group-d) · [总目录](#top)

<a id="s22"></a>

### 22　全文检索、向量索引与重排

**前置**　[05 经典机器学习与泛化](#s05) · [07 自然语言处理与分词](#s07)

**知识顺序**　分词与倒排 → BM25 → 稠密和稀疏向量 → FLAT、HNSW、IVF、PQ → 多路融合与重排

1. [Elastic Practical BM25 第2篇](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables) （英）　对照词频、逆文档频率和文档长度归一化的曲线。
2. [Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) （英）　先以 Flat 精确搜索为参照，再读 HNSW、IVF 和 PQ 的表示与索引结构。
3. [Sentence Transformers](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) （英）　看 Retrieve and Re-Rank 示例，区分双编码器与交叉编码器。
4. [Elasticsearch Ranking and Reranking](https://www.elastic.co/docs/solutions/search/ranking) （英）　找融合与重排部分，查 RRF 如何合并多个排序列表。

**小练习**　自拟五条标题和两个含专有名词的问题，分别按关键词与语义排序，检查前两条结果。

**自测**　扩大召回集合、改变索引参数和增加重排分别改变哪一个环节？

[回到本板块](#group-d) · [总目录](#top)

<a id="s23"></a>

### 23　RAG、知识库与结构化查询

**前置**　[08 Transformer 与自回归生成](#s08) · [22 全文检索、向量索引与重排](#s22)

**知识顺序**　解析与切分 → 元数据和权限 → 查询改写 → 召回和重排 → 证据注入 → 生成与引用 → Text-to-SQL

1. [All-in-RAG](https://datawhalechina.github.io/all-in-rag/) （中）　按数据准备、索引、检索进阶、生成与评估的顺序读，重点看混合检索和 Text2SQL。
2. [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) （英）　阅读架构图和方法部分，辨认参数化记忆与外部语料。
3. [Ragas 指标目录](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) （英）　对照上下文精确率、召回率和忠实度的定义及输入字段。
4. [Yale Spider](https://yale-lily.github.io/spider) （英）　看数据库 Schema、自然语言问题和 SQL 的对应样例，手查一个结果。

**小练习**　把同一页表格切成不同片段，找一条提问，逐步查看证据在哪一步丢失。

**自测**　语料没有答案、证据没召回、答案没忠实使用证据，怎样用三个小例子区别？

[回到本板块](#group-d) · [总目录](#top)

<a id="s24"></a>

### 24　推荐系统、广告与个性化排序

**前置**　[05 经典机器学习与泛化](#s05) · [22 全文检索、向量索引与重排](#s22)

**知识顺序**　协同过滤 → 双塔召回 → 排序和重排 → 点击与转化预估 → 冷启动、探索和反馈偏差

1. [Google 推荐系统](https://developers.google.com/machine-learning/recommendation?hl=zh-cn) （中）　阅读候选生成、评分与重新排序，建立整体结构。
2. [Datawhale Fun-Rec](https://github.com/datawhalechina/fun-rec) （中）　选第 1 至 3 章的候选召回、偏好预测与重排示例，画一次用户特征流。
3. [Recommenders](https://github.com/recommenders-team/recommenders) （英）　在示例笔记本找协同过滤、排序指标和离线评估，跟一个小数据集。

**小练习**　在用户与物品矩阵中遮住一条交互，用相似用户和相似物品各推一次。

**自测**　没点击和没曝光为什么需要区分？点击率、转化率与排序相关性有什么区别？

[回到本板块](#group-d) · [总目录](#top)

<a id="s25"></a>

### 25　图学习、知识图谱与 GraphRAG

**前置**　[06 神经网络与深度学习](#s06) · [23 RAG、知识库与结构化查询](#s23)

**知识顺序**　实体关系 → 节点与边 → 图嵌入和消息传递 → 社区结构 → 子图与文本联合检索

1. [Graph Representation Learning](https://www.cs.mcgill.ca/~wlh/grl_book/) （英）　读图基础、节点嵌入和图神经网络，先理解邻居聚合。
2. [Stanford CS224W](https://web.stanford.edu/class/cs224w/) （英）　按课程内容找图表示、链接预测和消息传递的相关材料。
3. [Microsoft GraphRAG](https://microsoft.github.io/graphrag/) （英）　先读索引流程，再看 Local Search 和 Global Search 的输入输出。

**小练习**　把一页项目介绍画成人、系统、模块和依赖关系，再比较两跳查询和段落查询的结果。

**自测**　知识图谱、图神经网络和基于图的检索分别处理什么？

[回到本板块](#group-d) · [总目录](#top)

<a id="group-e"></a>

## E　大模型应用与 Agent

从一次调用开始，逐步加入状态、工具、环境反馈和长任务。

[26 提示、输出约束与工具调用](#s26) · [27 Agent Loop 与工作流编排](#s27) · [28 上下文工程、记忆与状态](#s28) · [29 MCP、Skills 与宿主生态](#s29) · [30 长任务、多 Agent 与计算机操作](#s30)

<a id="s26"></a>

### 26　提示、输出约束与工具调用

**前置**　[08 Transformer 与自回归生成](#s08)

**知识顺序**　消息与指令 → 少样本示范 → Prompt 模板 → 结构化输出 → 函数调用与结果回填

1. [大模型系列课程中文版](https://github.com/datawhalechina/llm-cookbook) （中）　先找提示工程与系统构建的示例，保留一对修改前后的输入输出。
2. [Lilian Weng Prompt Engineering](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/) （英）　读示例、分解、外部工具与提示变化，注意原文实验使用的模型。
3. [vLLM Structured Outputs](https://docs.vllm.ai/en/stable/features/structured_outputs/) （英）　对照 JSON Schema、选择和正则表达式输出示例，观察约束生效的阶段。
4. [Anthropic Writing Effective Tools](https://www.anthropic.com/engineering/writing-tools-for-agents) （英）　从工具定义、返回值和工具评测的实际示例入手。

**小练习**　把同一个查询写成自然语言回答、JSON 输出和工具请求，标出三者的停止位置。

**自测**　模型生成的工具调用描述由谁执行？格式正确能证明参数符合业务含义吗？

[回到本板块](#group-e) · [总目录](#top)

<a id="s27"></a>

### 27　Agent Loop 与工作流编排

**前置**　[26 提示、输出约束与工具调用](#s26)

**知识顺序**　观察、行动、反馈 → ReAct → 路由与工作流 → 状态图 → 中断和恢复

1. [李博杰《深入理解 AI Agent》](https://github.com/bojieli/ai-agent-book) （中）　从第 1 章和工具使用章节建立整体结构，配套代码按主题选读。
2. [Anthropic Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) （英）　对照串联、路由、并行、协调者与自主 Agent 的图。
3. [LangChain Overview](https://docs.langchain.com/oss/python/langchain/overview) （英）　对照工具定义、模型调用和 Agent 示例，标出框架代管的环节。
4. [nanoAgent](https://github.com/sanbuphy/nanoAgent) （英）　读主循环、工具执行与消息追加的代码，手动走两轮。
5. [LangGraph Overview](https://docs.langchain.com/oss/python/langgraph/overview) （英）　找 State、节点、条件边和持久化相关入口，把主循环映射到图。

**小练习**　拿一次两步工具调用，画出对话、环境状态、停止条件，分别用循环和状态图表达。

**自测**　固定工作流和模型自主选择动作时，控制权分别在哪一层？

[回到本板块](#group-e) · [总目录](#top)

<a id="s28"></a>

### 28　上下文工程、记忆与状态

**前置**　[23 RAG、知识库与结构化查询](#s23) · [27 Agent Loop 与工作流编排](#s27)

**知识顺序**　系统指令 → 工具描述 → 会话历史 → 检索和记忆 → 压缩与隔离 → 持久状态

1. [深入理解 AI Agent](https://github.com/bojieli/ai-agent-book) （中）　读上下文和记忆章节，按生命周期整理信息来源。
2. [Anthropic Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) （英）　对照按需载入、压缩、笔记与子任务隔离的实例。
3. [LangGraph Memory](https://docs.langchain.com/oss/python/langgraph/add-memory) （英）　看短期和长期记忆示例，找出线程标识与持久化存储的分界。

**小练习**　同一段三轮对话，分别只保留窗口、生成摘要、按需检索，比较遗失的事实。

**自测**　模型上下文、应用数据库、检查点和 KV Cache 各自保存了什么？

[回到本板块](#group-e) · [总目录](#top)

<a id="s29"></a>

### 29　MCP、Skills 与宿主生态

**前置**　[27 Agent Loop 与工作流编排](#s27)

**知识顺序**　Host、Client、Server → 初始化和发现 → Tools、Resources、Prompts → 技能包与渐进加载

1. [微软 MCP for Beginners](https://github.com/microsoft/mcp-for-beginners/blob/main/translations/zh-CN/README.md) （中）　从架构、核心概念到第一个客户端与服务端示例。
2. [MCP Architecture Overview](https://modelcontextprotocol.io/docs/learn/architecture) （英）　读数据层、传输层和生命周期，沿着时序理解发现和调用。
3. [Agent Skills Specification](https://agentskills.io/specification) （英）　读目录结构、SKILL.md、元数据、正文与附加材料的装载方式。

**小练习**　拿一个只读查询，逐段标注宿主、模型、MCP 双端、业务 API 与技能说明之间传了什么。

**自测**　Function Calling、MCP、Skills 与 CLI 分别定义了哪部分行为？

[回到本板块](#group-e) · [总目录](#top)

<a id="s30"></a>

### 30　长任务、多 Agent 与计算机操作

**前置**　[28 上下文工程、记忆与状态](#s28) · [29 MCP、Skills 与宿主生态](#s29)

**知识顺序**　执行环境 Harness → 任务分解 → 子任务与并行 → 代码和 GUI 操作 → 持久进度与结果验证

1. [Learn Claude Code](https://learn.shareai.run/zh/) （中）　从 Agent Loop 读到工具、子 Agent 与上下文压缩，作为教学实现阅读。
2. [Anthropic Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) （英）　比较初始化与后续会话，观察进度文件、功能清单和测试的分工。
3. [Anthropic Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) （英）　读协调、委派、信息压缩和评估环节。
4. [SWE-bench](https://github.com/swe-bench/SWE-bench) （英）　看仓库问题、代码补丁和测试环境之间的关系，再对照桌面操作评测。
5. [OSWorld 论文](https://arxiv.org/abs/2404.07972) （英）　看任务定义、环境与执行结果验证，再对照代码任务的自动测试。

**小练习**　用一条编程或桌面任务记录画出动作、环境变化、检查和恢复点，标出哪些结果可独立验证。

**自测**　长任务恢复时除了对话历史还需要什么？并行子任务的依赖怎样表达？

[回到本板块](#group-e) · [总目录](#top)

<a id="group-f"></a>

## F　多模态、机器人与科学计算

把图像、语音、视频、传感器和物理场看作不同结构的输入，理解表示、生成与反馈。

[31 计算机视觉与文档智能](#s31) · [32 音频、语音识别、合成与实时交互](#s32) · [33 视觉语言模型与跨模态理解](#s33) · [34 图像生成、扩散与可控编辑](#s34) · [35 视频生成、时空表示与评价](#s35) · [36 具身智能、机器人与控制](#s36) · [37 科学智能与物理系统建模](#s37)

<a id="s31"></a>

### 31　计算机视觉与文档智能

**前置**　[06 神经网络与深度学习](#s06)

**知识顺序**　卷积与特征图 → 分类、检测和分割 → 文字识别 OCR → 版面、表格与阅读顺序

1. [Stanford CS231n 讲义](https://cs231n.github.io/) （英）　从图像分类和卷积网络开始，按图观察感受野、步幅和特征图。
2. [PaddleOCR 文档](https://www.paddleocr.ai/latest/) （中）　分别读通用 OCR、版面分析和表格识别的输入输出示例。
3. [Docling](https://github.com/docling-project/docling) （英）　沿文档转换示例看解析后的层级、阅读顺序和导出格式。

**小练习**　取一页公开双栏 PDF，手工标出段落、表头、单元格和阅读顺序，对照解析示例。

**自测**　为什么识别出了每个字，提取出来的表格仍可能是错的？

[回到本板块](#group-f) · [总目录](#top)

<a id="s32"></a>

### 32　音频、语音识别、合成与实时交互

**前置**　[06 神经网络与深度学习](#s06) · [07 自然语言处理与分词](#s07)

**知识顺序**　采样与频谱 → 端点检测与说话人区分 → ASR → 翻译 → TTS → 流式传输与打断

1. [Hugging Face 音频课程](https://huggingface.co/learn/audio-course/zh-CN/chapter0/introduction) （中）　从第 1 单元的音频数据处理开始，再读第 5 单元自动语音识别和第 6 单元文本到语音。
2. [OpenAI Whisper](https://github.com/openai/whisper) （英）　阅读转写与翻译示例，辨认音频输入、语言标记、分段和文本输出。
3. [CosyVoice](https://github.com/QwenAudio/CosyVoice) （英）　阅读支持的语音生成模式及流式示例，重点比较输入条件。
4. [WebRTC 入门](https://webrtc.org/getting-started/overview) （英）　从媒体流、连接和音轨理解实时语音的传输层。

**小练习**　给一句带停顿的语音画时间轴，标注什么时候能识别文字、确定句尾、开始播放和停止播放。

**自测**　语音识别错误、断句错误、翻译错误和语音播放延迟怎样区分？

[回到本板块](#group-f) · [总目录](#top)

<a id="s33"></a>

### 33　视觉语言模型与跨模态理解

**前置**　[08 Transformer 与自回归生成](#s08) · [31 计算机视觉与文档智能](#s31)

**知识顺序**　图像分块 → ViT → 图文对比学习 → 视觉编码和投影 → 多模态语言模型 → 视频时序理解

1. [Hugging Face 视觉语言模型详解](https://huggingface.co/blog/zh/vlms) （中）　按架构图拆解视觉编码器、投影层和语言模型。
2. [CLIP 论文](https://arxiv.org/abs/2103.00020) （英）　从首幅训练与推理对照图理解对比学习和零样本分类。
3. [Qwen3-VL 官方仓库](https://github.com/QwenLM/Qwen3-VL) （英）　对照单图、多图和视频输入示例，观察输入组织和空间、时间信息。

**小练习**　沿着图片问答示例，从图像预处理一直标到输出 Token，画出图像和文本在哪一步结合。

**自测**　CLIP 给图片和文本打相似度分数，与能描述图像的模型有什么差别？

[回到本板块](#group-f) · [总目录](#top)

<a id="s34"></a>

### 34　图像生成、扩散与可控编辑

**前置**　[06 神经网络与深度学习](#s06) · [08 Transformer 与自回归生成](#s08)

**知识顺序**　潜变量和自编码器 → 对抗生成 GAN → 加噪与去噪 → 条件引导 → 潜空间扩散、DiT 与流匹配

1. [Hugging Face Diffusion Course](https://huggingface.co/learn/diffusion-course/unit0/1) （英）　先跟基础扩散、从零训练、条件生成和 Stable Diffusion 单元。
2. [Diffusers 中文文档](https://huggingface.co/docs/diffusers/zh/index) （中）　查管道、模型和调度器的组成，按一份最小示例读代码。
3. [Generative Adversarial Nets](https://arxiv.org/abs/1406.2661) （英）　从引言理解生成器与判别器的训练关系，再和去噪模型对照。
4. [DDPM 原论文](https://arxiv.org/abs/2006.11239) （英）　对照训练与采样两段伪代码，画前向加噪和反向生成。
5. [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) （英）　从架构图看图像块、时间步与类别条件怎样送入 Transformer。
6. [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747) （英）　读引言与方法图，辨认样本沿概率路径移动时所学习的向量场。

**小练习**　给一张图的多步去噪示意标上训练目标、采样步骤与条件信息的入口。

**自测**　为什么训练时可以先选一个噪声时刻，生成时却通常需要多个采样步骤？

[回到本板块](#group-f) · [总目录](#top)

<a id="s35"></a>

### 35　视频生成、时空表示与评价

**前置**　[33 视觉语言模型与跨模态理解](#s33) · [34 图像生成、扩散与可控编辑](#s34)

**知识顺序**　帧与片段 → 时空分块 → 视频生成 → 运动、身份与场景一致性 → 分维度评估

1. [OpenAI 视频生成研究报告](https://openai.com/index/video-generation-models-as-world-simulators/) （英）　看时空表示、生成例子和限制，区分作者展示的现象与未公开的实现。
2. [VBench 项目页](https://vchitect.github.io/VBench-project/) （英）　看主体一致性、运动平滑度、动态程度等维度的示例，比较不同失效现象。
3. [Qwen3-VL 视频输入](https://github.com/QwenLM/Qwen3-VL) （英）　对比视频理解中的采样和生成模型中的时空表示，记录观察范围的差别。

**小练习**　在公开样例里记录主体、背景、镜头、运动四条时间线，分开观察画质和时间一致性。

**自测**　单帧清晰的视频为什么仍会出现主体消失或运动不连贯？

[回到本板块](#group-f) · [总目录](#top)

<a id="s36"></a>

### 36　具身智能、机器人与控制

**前置**　[11 强化学习与序贯行为](#s11) · [33 视觉语言模型与跨模态理解](#s33)

**知识顺序**　传感器与动作 → 状态估计 → 反馈控制 → 示范数据 → 模仿学习与视觉语言动作模型 → 仿真和现实差异

1. [Hugging Face Robotics Course](https://huggingface.co/learn/robotics-course/unit0/1) （英）　先认清机器人组成、数据集、示范与策略，再看仿真相关内容。
2. [ACT 论文](https://arxiv.org/abs/2304.13705) （英）　看动作分块、模仿学习与双臂操作数据的图示。
3. [RT-2 论文](https://arxiv.org/abs/2307.15818) （英）　看图像、语言指令与动作的表示如何连接。
4. [LeRobot](https://github.com/huggingface/lerobot) （英）　阅读数据集结构、离线示例与仿真部分，观察状态、图像和动作的时间对齐。

**小练习**　画一次仿真机械臂抓取的观察、动作、环境变化和下一次观测，先用示意图学习。

**自测**　视频预测下一帧、策略输出下一步动作和底层控制回路有什么区别？

[回到本板块](#group-f) · [总目录](#top)

<a id="s37"></a>

### 37　科学智能与物理系统建模

**前置**　[11 强化学习与序贯行为](#s11) · [21 时序预测、异常检测与运筹优化](#s21) · [25 图学习、知识图谱与 GraphRAG](#s25)

**知识顺序**　观测场 → 时空网格或图 → 代理模型 → 多步滚动预测 → 独立观测验证

1. [DeepMind GraphCast 图解](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/) （英）　从气象变量、空间网格和预测例子理解科学计算中的学习模型。
2. [GraphCast 论文](https://arxiv.org/abs/2212.12794) （英）　从模型架构和评估图表了解图神经网络如何处理多尺度空间关系。
3. [Google DeepMind WeatherNext 仓库](https://github.com/google-deepmind/weathernext) （英）　在仓库中找 GraphCast 的示例笔记本，查看输入、外生信息和目标变量，先不下载完整数据。

**小练习**　用天气预报例子画一次输入、六小时预测、继续滚动预测的过程，区分空间误差与时间累积误差。

**自测**　只观察一步预测，为什么很难判断多日预报的表现？

[回到本板块](#group-f) · [总目录](#top)

<a id="group-g"></a>

## G　平台、质量、安全与生产工程

沿着模型和应用上线后的真实链路，认识服务、版本、评估、运行和风险。

[38 应用后端、模型网关与平台服务](#s38) · [39 MLOps、LLMOps 与数据版本](#s39) · [40 模型、检索与 Agent 评估](#s40) · [41 可观测性、可靠性与故障恢复](#s41) · [42 AI 安全、隐私、偏差与治理](#s42)

<a id="s38"></a>

### 38　应用后端、模型网关与平台服务

**前置**　[17 LLM 推理原理与性能指标](#s17) · [26 提示、输出约束与工具调用](#s26)

**知识顺序**　异步接口 → 流式响应 → 模型网关 → 路由与配额 → 推理服务 → 容器编排

1. [FastAPI 教程](https://fastapi.tiangolo.com/zh/tutorial/) （中）　查依赖注入、参数校验、异步和中间件，用来读懂接入层。
2. [LiteLLM AI Gateway](https://docs.litellm.ai/docs/simple_proxy) （英）　从代理服务示例认识统一接口、路由、密钥和预算。
3. [Kubernetes 概述](https://kubernetes.io/zh-cn/docs/concepts/overview/) （中）　顺读 Pod、Deployment、Service 与调度相关概念。
4. [KServe](https://kserve.github.io/website/) （英）　从模型服务概述和推理服务资源示例，观察模型如何成为可部署的服务。

**小练习**　画一条流式请求，从用户端到模型副本，再标出每段身份、超时与返回事件。

**自测**　推理引擎、网关、应用后端和容器平台各维护什么状态？

[回到本板块](#group-g) · [总目录](#top)

<a id="s39"></a>

### 39　MLOps、LLMOps 与数据版本

**前置**　[14 数据工程与训练语料](#s14) · [38 应用后端、模型网关与平台服务](#s38)

**知识顺序**　数据与特征版本 → 训练实验 → 模型注册 → 提示和索引版本 → 自动测试、灰度与回滚

1. [Full Stack Deep Learning 2022](https://fullstackdeeplearning.com/course/2022/) （英）　看第 2、4、5、6 讲，沿实验管理、数据、发布与持续学习连成一条线。
2. [FSDL LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/) （英）　看 LLMOps 和 askFSDL 项目讲解，按版本理解案例中的组件。
3. [MLflow](https://mlflow.org/docs/latest/ml/) （英）　查实验跟踪、模型注册与版本示例，辨认 run、artifact 和 model 的关系。
4. [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) （英）　选一份实验追踪或监控作业，读输入、输出和保存的元数据。

**小练习**　从某次回答反向查找它依赖的模型、提示、索引、工具和环境版本，圈出无法复现的内容。

**自测**　只记录一个模型名为什么不能重现一次完整回答？

[回到本板块](#group-g) · [总目录](#top)

<a id="s40"></a>

### 40　模型、检索与 Agent 评估

**前置**　[03 概率、统计与不确定性](#s03) · [23 RAG、知识库与结构化查询](#s23) · [27 Agent Loop 与工作流编排](#s27)

**知识顺序**　任务与样本 → 评分标准 → 人工、程序与模型裁判 → 多次运行 → 分层误差与回归

1. [Hamel Husain Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) （英）　从逐条看样本读到单元测试、模型评分和线上观察。
2. [Anthropic Demystifying Evals for AI Agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) （英）　重点看 task、trial、grader、trace、outcome 和多次运行的不同统计方式。
3. [Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) （英）　读位置、长度与自我偏好等偏差实验，复述实验控制了哪些变量。
4. [深入理解 AI Agent 第7章](https://github.com/bojieli/ai-agent-book/blob/main/book/chapter7.md) （中）　读开篇任务与实验举例，对照前述评分对象。

**小练习**　拿十条回答，先匿名打分再交换顺序，找出裁判分歧。另取一条工具轨迹，检查最终环境状态。

**自测**　答案正确、证据忠实、工具执行成功和完整任务成功，能否互相替代？

[回到本板块](#group-g) · [总目录](#top)

<a id="s41"></a>

### 41　可观测性、可靠性与故障恢复

**前置**　[38 应用后端、模型网关与平台服务](#s38) · [39 MLOps、LLMOps 与数据版本](#s39)

**知识顺序**　日志、指标与链路追踪 → 服务目标 → 长尾时延 → 重试和幂等 → 降级、恢复与回放

1. [Google Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/) （英）　选服务目标、分布式监控、过载和级联故障章节。
2. [Langfuse Observability](https://langfuse.com/docs/observability/overview) （英）　顺着 Trace、Observation 与 Session 的示例，观察嵌套工具和生成请求。
3. [The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/) （英）　选告警、事件响应与故障复盘练习，核对每条证据能解释什么。

**小练习**　在一条虚拟轨迹里加入工具超时、重试和重复回执，画出用户等待与实际执行两个时间线。

**自测**　模型服务返回成功时，为什么用户任务仍可能没有完成？

[回到本板块](#group-g) · [总目录](#top)

<a id="s42"></a>

### 42　AI 安全、隐私、偏差与治理

**前置**　[14 数据工程与训练语料](#s14) · [40 模型、检索与 Agent 评估](#s40)

**知识顺序**　数据权利与隐私 → 模型供应链 → 不可信输入 → 授权和隔离 → 人工复核 → 分群差异与可追溯性

1. [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993) （英）　读适用用途、分群结果和使用限制示例，对照数据说明书。
2. [Google SAIF](https://saif.google/) （英）　看 AI 系统组件与防护措施之间的映射，从数据、模型、基础设施、应用分层学习。
3. [OWASP GenAI 风险目录](https://genai.owasp.org/llm-top-10/) （英）　关注不可信内容、过度授权和敏感信息披露的定义、缓解与验证方法。
4. [Fairlearn 用户指南](https://fairlearn.org/main/user_guide/index.html) （英）　学习分组指标与公平性评估，用同一个分类模型比较群体间的误差。

**小练习**　给一个文档助手画出数据、身份、索引、模型、工具及日志的边界，标出哪些位置保存了副本。

**自测**　模型遵循指令、用户拥有权限和系统能够证明操作来源，有什么区别？

[回到本板块](#group-g) · [总目录](#top)

<a id="group-h"></a>

## H　人、产品、实验与产业研究

学习怎样研究人的使用行为、读懂实验与成本资料，以及团队和产业如何运转。

[43 人机交互与 AI 产品研究](#s43) · [44 因果推断、A/B 测试与行为数据](#s44) · [45 AI 成本、经济学与产业结构](#s45) · [46 AI 研究、工程团队与知识协作](#s46) · [47 论文阅读、复现与前沿研究](#s47)

<a id="s43"></a>

### 43　人机交互与 AI 产品研究

**前置**　[01 人工智能全景与经典 AI](#s01) · [26 提示、输出约束与工具调用](#s26)

**知识顺序**　任务观察 → 用户心智模型 → 能力发现 → 信任校准 → 纠错、反馈与无障碍

1. [Google 机器学习问题构建](https://developers.google.com/machine-learning/problem-framing?hl=zh-cn) （中）　读问题描述、输入输出、模型目标和成功指标的例子。
2. [Google PAIR Guidebook](https://pair.withgoogle.com/guidebook/) （英）　选用户需求、心智模型、可解释性、反馈和错误恢复章节。
3. [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/) （英）　对照人机交互指南中的初次使用、正常使用、出错和长期使用四个阶段。
4. [FSDL UX for Language User Interfaces](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/) （英）　看语言界面设计一讲，记录对话、内嵌辅助与编辑界面的差异。

**小练习**　选一个常用 AI 功能，记录第一次使用和第一次出错时，人看到了什么、做了什么。

**自测**　用户对能力的预期怎样形成？信任不足和过度信任各有什么表现？

[回到本板块](#group-h) · [总目录](#top)

<a id="s44"></a>

### 44　因果推断、A/B 测试与行为数据

**前置**　[03 概率、统计与不确定性](#s03) · [05 经典机器学习与泛化](#s05)

**知识顺序**　观察与干预 → 反事实 → 随机分组 → 置信区间与功效 → 分层异质性 → 准实验

1. [Google 良好的数据分析](https://developers.google.com/machine-learning/guides/good-data-analysis?hl=zh-cn) （中）　读数据切片、异常、数据完整性与结果检查。
2. [Brady Neal 因果推断课程](https://www.bradyneal.com/causal-inference-course) （英）　从潜在结果和因果图开始，到混杂、识别和处理效应。
3. [Causal Inference for the Brave and True](https://matheusfacure.github.io/python-causality-handbook/landing-page.html) （英）　先跑随机实验，再看匹配和双重差分的笔记本。
4. [Microsoft Research 实验指标误读](https://www.microsoft.com/en-us/research/publication/a-dirty-dozen-twelve-common-metric-interpretation-pitfalls-in-online-controlled-experiments/) （英）　读多个真实实验中的指标陷阱，对照分母、观察窗口和样本构成。

**小练习**　造一张按用户、任务、调用记录的表，用不同分母算比例，再模拟只有熟练用户先开通的情形。

**自测**　活跃用户效率更高，这一观察还可能由哪些因素解释？

[回到本板块](#group-h) · [总目录](#top)

<a id="s45"></a>

### 45　AI 成本、经济学与产业结构

**前置**　[17 LLM 推理原理与性能指标](#s17) · [44 因果推断、A/B 测试与行为数据](#s44)

**知识顺序**　算力和用量 → 单位成本与利用率 → 固定成本和边际成本 → 价值链、产业采用与劳动变化

1. [FinOps for AI](https://www.finops.org/wg/finops-for-ai-overview/) （英）　阅读 AI 资源计量、成本与用量的概述，识别自托管与托管服务中的费用项。
2. [FinOps Unit Economics](https://www.finops.org/framework/capabilities/unit-economics/) （英）　从技术单位和业务单位两种口径理解成本分摊。
3. [Stanford AI Index](https://hai.stanford.edu/ai-index) （英）　在年度报告按经济、研发、技术性能和社会影响读图，核对数据来源与年份。
4. [Anthropic Economic Index](https://www.anthropic.com/economic-index) （英）　读任务分类与样本方法，辨认平台使用样本和整体劳动力数据的差别。

**小练习**　用一组假设数字分别按调用、完成任务和活跃用户分摊同一份成本，写清每个分母。

**自测**　推理单价下降、产品总成本下降和用户净节省时间为什么是三个不同的量？

[回到本板块](#group-h) · [总目录](#top)

<a id="s46"></a>

### 46　AI 研究、工程团队与知识协作

**前置**　[01 人工智能全景与经典 AI](#s01) · [39 MLOps、LLMOps 与数据版本](#s39)

**知识顺序**　研究验证 → 工程复现 → 领域知识传递 → 团队协作 → 平台与业务团队 → 组织学习

1. [Full Stack Deep Learning 第8讲](https://fullstackdeeplearning.com/course/2022/) （英）　看 ML Teams and Project Management，理解机器学习团队的角色与协作。
2. [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html) （英）　读知识共享、团队领导、工程效率和文档相关章节。
3. [Team Topologies](https://teamtopologies.com/key-concepts) （英）　阅读团队类型、交互模式和认知负荷的概念图，观察一种组织理论如何描述协作。

**小练习**　从一个开源项目找一篇研究说明、一份代码变更和一份发布说明，追踪同一概念如何被传递。

**自测**　研究结果、可维护实现和持续运行的服务依赖哪些不同知识？

[回到本板块](#group-h) · [总目录](#top)

<a id="s47"></a>

### 47　论文阅读、复现与前沿研究

**前置**　[03 概率、统计与不确定性](#s03) · [08 Transformer 与自回归生成](#s08)

**知识顺序**　文献检索 → 问题设定 → 数据、基线和方法 → 消融与外推 → 复现 → 跟踪后续工作

1. [S. Keshav How to Read a Paper](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf) （英）　读三遍阅读法，分别记录研究问题、方法与细节。
2. [Hugging Face Daily Papers](https://huggingface.co/papers) （英）　用关键词找到一篇原始论文和它的后续工作，再回原文核对结论。
3. [Anthropic Engineering](https://www.anthropic.com/engineering) （英）　选一篇有实验或故障分析的工程文章，和对应论文比较证据形式。
4. [RUCAIBox LLM Survey](https://github.com/RUCAIBox/LLMSurvey) （英）　从综述目录反查一组早期论文，按发表时间补齐研究脉络。

**小练习**　从第 18 或 19 节选一篇论文，重画核心图并找出决定图中差异的三个实验条件。

**自测**　作者直接测量了什么，哪些属于作者的解释，哪些仍有待验证？

[回到本板块](#group-h) · [总目录](#top)
