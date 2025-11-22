import { Language, Translation } from './types';

export const CONTENT: Record<Language, Translation> = {
  [Language.EN]: {
    nav: {
      home: "Start",
      problem: "1. The Bottleneck",
      architecture: "2. Architecture",
      attention: "3. Self-Attention",
      qkv: "4. Q / K / V",
      position: "5. Positional Encoding",
      training: "6. Training",
      results: "7. Results",
    },
    hero: {
      title: "Attention Is All You Need",
      subtitle: "A definitive, interactive deep-dive into the paper that revolutionized Natural Language Processing. Designed for total conceptual clarity.",
      cta: "Start the Lesson",
    },
    sections: {
      problem: {
        title: "The Problem with Recurrence",
        subtitle: "Sequential Computation inhibits Parallelization",
        description: "Prior to 2017, the state-of-the-art (RNNs, LSTMs) processed data sequentially. To understand the 5th word, you needed to compute the 4th, 3rd, 2nd, and 1st. This created a massive computational bottleneck.",
        details: [
          "Linear Time Complexity O(n): GPU cores sit idle waiting for the previous step.",
          "Long-term Memory Loss: Information decays as it travels through time steps.",
          "The Solution: The Transformer processes the entire sequence at once (O(1))."
        ]
      },
      architecture: {
        title: "The Transformer Architecture",
        subtitle: "Encoder-Decoder without Recurrence",
        description: "The model consists of two main stacks: the Encoder (left) and the Decoder (right). The Encoder maps an input sequence to a continuous representation (context). The Decoder generates the output sequence one token at a time, using both the previous output and the Encoder's context.",
        teacherNote: "Crucial Concept: The Encoder sees the future (bidirectional). The Decoder cannot see the future (unidirectional/masked). This is why they have different attention mechanisms."
      },
      attention: {
        title: "Self-Attention",
        subtitle: "Global Dependencies",
        description: "Self-attention allows the model to relate different positions of a single sequence to compute a representation. It looks at all words simultaneously to determine context.",
        details: [
          "It resolves ambiguity (e.g., does 'it' refer to the animal or the street?).",
          "Constant Path Length: Any word can talk to any other word immediately."
        ]
      },
      qkv: {
        title: "Scaled Dot-Product Attention",
        subtitle: "The Math Behind the Magic",
        description: "How does the model actually 'pay attention'? We split every word embedding into three vectors: Query, Key, and Value.",
        teacherNote: "Think of a database or a library search. The Query is what you are looking for. The Keys are the labels on the books. The Values are the content of the books. If Query matches Key, you get the Value.",
      },
      position: {
        title: "Positional Encoding",
        subtitle: "Injecting Order into Chaos",
        description: "Since the Transformer sees all words at once, it has no concept of 'first' or 'last'. We must mathematically inject position information.",
        details: [
          "We add a vector to the word embedding.",
          "We use Sine and Cosine waves of different frequencies.",
          "Why waves? It allows the model to easily learn relative positions (linear functions)."
        ]
      },
      training: {
        title: "Training Regime",
        subtitle: "The Recipe for Success",
        description: "The paper didn't just propose a model; it proposed a specific way to train it using the Adam optimizer with a custom learning rate schedule.",
        teacherNote: "Crucial Detail: The learning rate increases linearly (warmup) and then decays. This prevents the model from diverging early on when parameters are random."
      },
      results: {
        title: "State of the Art Results",
        subtitle: "Efficiency meets Accuracy",
        description: "The Transformer achieved a new BLEU score record of 28.4 on EN-DE translation, surpassing ensembles of previous models at a fraction of the training cost.",
        details: [
          "Training cost reduced from 1.0e20 FLOPs to 3.3e18 FLOPs.",
          "Established a new paradigm for NLP (foundation for BERT, GPT, etc.)."
        ]
      }
    },
    architectureViz: {
      encoder: {
        title: "Encoder Stack (Nx6)",
        subtitle: "The Understanding Engine",
        description: "Processes the input sequence all at once.",
        analogy: "Like a reader who reads the whole sentence and highlights key relationships.",
        technical: "Composition: 6 identical layers. Output: A matrix of Keys (K) and Values (V) representing the input context."
      },
      decoder: {
        title: "Decoder Stack (Nx6)",
        subtitle: "The Generation Engine",
        description: "Generates the output sequence one token at a time.",
        analogy: "Like a translator writing the result. It looks at what it has written so far, and looks back at the original text.",
        technical: "Composition: 6 identical layers. Uses 'Masked' attention to prevent looking ahead."
      },
      inputs: {
        title: "Inputs",
        subtitle: "Raw Text",
        description: "The source sentence (e.g., 'Je suis étudiant').",
        analogy: "The raw material.",
        technical: "Tokenized into integers (indices in vocabulary)."
      },
      embeddings: {
        title: "Input Embedding",
        subtitle: "Vector Space",
        description: "Converts integer tokens into dense vectors of dimension d_model (512).",
        analogy: "Converting a word into a list of numbers that represent its meaning.",
        technical: "Learned lookup table. Multiplied by sqrt(d_model)."
      },
      mha: {
        title: "Multi-Head Attention",
        subtitle: "Self-Attention",
        description: "The layer where words 'look at' each other to gather context.",
        analogy: "A group discussion where everyone listens to everyone else to clarify meaning.",
        technical: "Computes Attention(Q, K, V) in parallel h=8 times. Bidirectional."
      },
      maskedMha: {
        title: "Masked Multi-Head Attention",
        subtitle: "Causal Attention",
        description: "Similar to standard attention, but positions can only attend to previous positions.",
        analogy: "Writing a test where you cover the answers (future words) so you can't cheat.",
        technical: "Sets future positions to -infinity before Softmax. Preserves auto-regressive property."
      },
      crossAttn: {
        title: "Cross-Attention",
        subtitle: "Encoder-Decoder Attention",
        description: "The bridge between stacks. The Decoder looks at the Encoder's output.",
        analogy: "The translator (Decoder) looking back at the original sentence (Encoder) to find the right word.",
        technical: "Queries (Q) come from Decoder. Keys (K) and Values (V) come from Encoder."
      },
      ffn: {
        title: "Feed Forward Network",
        subtitle: "Processing",
        description: "A simple neural network applied to each position independently.",
        analogy: "Individual reflection after the group discussion.",
        technical: "Two linear transformations with ReLU in between. Dim: 512 -> 2048 -> 512."
      },
      addNorm: {
        title: "Add & Norm",
        subtitle: "Stabilization",
        description: "Residual connection followed by Layer Normalization.",
        analogy: "A checkpoint to ensure information isn't lost and numbers don't explode.",
        technical: "LayerNorm(x + Sublayer(x)). Crucial for training deep networks."
      },
      linear: {
        title: "Linear & Softmax",
        subtitle: "Probability Output",
        description: "Projects the vector back to vocabulary size and calculates probabilities.",
        analogy: "Selecting the most likely next word from the dictionary.",
        technical: "Linear projection to vocab size (e.g., 37k), then Softmax."
      }
    },
    interactive: {
      rnnLabel: "RNN (Sequential - Slow)",
      transformerLabel: "Transformer (Parallel - Fast)",
      play: "Run Simulation",
      reset: "Reset",
      hoverInstruction: "Hover over words to visualize how attention weights connect related concepts.",
      clickInstruction: "Click architecture blocks to reveal their specific function.",
      qkv: {
        query: "Query (Q)",
        key: "Key (K)",
        value: "Value (V)",
        dotProduct: "Dot Product (Similarity)",
        softmax: "Softmax (Probability)",
        output: "Weighted Sum (Result)",
        analogy: "Analogy: Searching for a book in a library."
      }
    }
  },
  [Language.CN]: {
    nav: {
      home: "开始",
      problem: "1. 序列瓶颈",
      architecture: "2. 整体架构",
      attention: "3. 自注意力",
      qkv: "4. Q / K / V 详解",
      position: "5. 位置编码",
      training: "6. 训练细节",
      results: "7. 实验结果",
    },
    hero: {
      title: "Attention Is All You Need",
      subtitle: "这篇论文彻底改变了自然语言处理。本站为您提供直观、深度且优雅的可视化解读，助您彻底掌握 Transformer。",
      cta: "开始课程",
    },
    sections: {
      problem: {
        title: "RNN 的局限性",
        subtitle: "序列计算阻碍了并行化",
        description: "在 2017 年之前，主流模型（RNN, LSTM）必须按顺序处理数据。要理解第 5 个词，必须先计算前 4 个。这造成了巨大的计算瓶颈。",
        details: [
          "线性时间复杂度 O(n)：GPU 核心不得不闲置等待上一步完成。",
          "长距离遗忘：信息在时间步的传递中逐渐衰减。",
          "解决方案：Transformer 同时处理整个序列 (O(1))。"
        ]
      },
      architecture: {
        title: "Transformer 架构",
        subtitle: "抛弃循环的编码器-解码器",
        description: "模型由两个主要的堆叠部分组成：编码器（左）和解码器（右）。编码器将输入序列映射为连续的表示（上下文）。解码器利用上一步的输出和编码器的上下文，逐个生成输出序列。",
        teacherNote: "关键概念：编码器可以看到“未来”（双向可见）。解码器不能看到“未来”（单向/掩码）。这就是为什么它们使用不同的注意力机制。"
      },
      attention: {
        title: "自注意力机制",
        subtitle: "捕捉全局依赖",
        description: "自注意力允许模型利用序列中不同位置的信息来计算当前位置的表示。它“同时”查阅所有单词来确定语境。",
        details: [
          "解决歧义（例如，“它”是指动物还是街道？）。",
          "常数路径长度：任何两个单词之间的距离都是 1，便于捕捉长距离依赖。"
        ]
      },
      qkv: {
        title: "缩放点积注意力",
        subtitle: "魔法背后的数学原理",
        description: "模型究竟如何“集中注意力”？我们将每个单词的嵌入向量拆分为三个向量：查询 (Query)、键 (Key) 和 值 (Value)。",
        teacherNote: "类比：图书馆检索。Query 是你想找的书的主题；Key 是书脊上的分类标签；Value 是书里的实际内容。如果 Q 和 K 匹配度高，你就能获得更多的 V。",
      },
      position: {
        title: "位置编码",
        subtitle: "在混沌中注入秩序",
        description: "由于 Transformer 并行看到所有单词，它本身没有“顺序”概念。我们必须通过数学方法注入位置信息。",
        details: [
          "我们将特定的位置向量加到词嵌入上。",
          "使用不同频率的正弦和余弦波。",
          "为什么用波？这使得模型容易学习相对位置（线性函数关系）。"
        ]
      },
      training: {
        title: "训练机制",
        subtitle: "成功的秘诀",
        description: "论文不仅提出了模型，还提出了一套特定的训练方案，使用 Adam 优化器配合自定义的学习率调度。",
        teacherNote: "关键细节：学习率首先线性增加（热身阶段），然后按平方根倒数衰减。这防止了模型在参数随机初始化的早期阶段发散。"
      },
      results: {
        title: "SOTA 实验结果",
        subtitle: "效率与准确性的统一",
        description: "Transformer 在英德翻译任务上达到了 28.4 的 BLEU 分数，以极低的训练成本超越了之前所有的模型组合。",
        details: [
          "训练算力成本从 1.0e20 FLOPs 降低到 3.3e18 FLOPs。",
          "确立了 NLP 的新范式（是 BERT, GPT 等模型的基础）。"
        ]
      }
    },
    architectureViz: {
      encoder: {
        title: "编码器堆栈 (Nx6)",
        subtitle: "理解引擎",
        description: "一次性处理整个输入序列。",
        analogy: "就像一个读者，读完整个句子并标记出关键的关系。",
        technical: "组成：6个相同的层。输出：代表输入上下文的键(K)和值(V)矩阵。"
      },
      decoder: {
        title: "解码器堆栈 (Nx6)",
        subtitle: "生成引擎",
        description: "逐个生成输出序列。",
        analogy: "就像一个翻译员。它查看已经写下的内容，并回头查看原文。",
        technical: "组成：6个相同的层。使用“掩码”注意力来防止偷看后面。"
      },
      inputs: {
        title: "输入",
        subtitle: "原始文本",
        description: "源句子（例如，“Je suis étudiant”）。",
        analogy: "原材料。",
        technical: "被标记化为整数（词汇表中的索引）。"
      },
      embeddings: {
        title: "输入嵌入",
        subtitle: "向量空间",
        description: "将整数 Token 转换为维度为 d_model (512) 的稠密向量。",
        analogy: "将单词转换为代表其含义的数字列表。",
        technical: "学习到的查找表。乘以 sqrt(d_model)。"
      },
      mha: {
        title: "多头注意力",
        subtitle: "自注意力",
        description: "单词之间互相“注视”以收集上下文的层。",
        analogy: "小组讨论，每个人都倾听其他人的意见以澄清含义。",
        technical: "并行计算 h=8 次 Attention(Q, K, V)。双向。"
      },
      maskedMha: {
        title: "掩码多头注意力",
        subtitle: "因果注意力",
        description: "与标准注意力类似，但位置只能关注其之前的位置。",
        analogy: "考试时把答案（未来的单词）盖住，这样你就不能作弊。",
        technical: "在 Softmax 之前将未来位置设置为 -infinity。保持自回归属性。"
      },
      crossAttn: {
        title: "交叉注意力",
        subtitle: "编码器-解码器注意力",
        description: "连接堆栈的桥梁。解码器查看编码器的输出。",
        analogy: "翻译员（解码器）回头看原句（编码器）以找到合适的词。",
        technical: "查询 (Q) 来自解码器。键 (K) 和 值 (V) 来自编码器。"
      },
      ffn: {
        title: "前馈网络",
        subtitle: "处理",
        description: "应用于每个位置的简单神经网络。",
        analogy: "小组讨论后的个人反思。",
        technical: "两个线性变换，中间有 ReLU。维度：512 -> 2048 -> 512。"
      },
      addNorm: {
        title: "残差连接 & 归一化",
        subtitle: "稳定性",
        description: "残差连接后跟层归一化。",
        analogy: "确保信息不丢失且数值不爆炸的检查点。",
        technical: "LayerNorm(x + Sublayer(x))。对于训练深层网络至关重要。"
      },
      linear: {
        title: "线性层 & Softmax",
        subtitle: "概率输出",
        description: "将向量投影回词汇表大小并计算概率。",
        analogy: "从字典中选择最可能的下一个词。",
        technical: "线性投影到词汇表大小（如 37k），然后 Softmax。"
      }
    },
    interactive: {
      rnnLabel: "RNN (串行 - 慢)",
      transformerLabel: "Transformer (并行 - 快)",
      play: "运行模拟",
      reset: "重置",
      hoverInstruction: "悬停在单词上，查看注意力权重如何连接相关的概念。",
      clickInstruction: "点击架构模块以查看其具体功能和作用。",
      qkv: {
        query: "查询向量 (Q)",
        key: "键向量 (K)",
        value: "值向量 (V)",
        dotProduct: "点积 (相似度)",
        softmax: "Softmax (归一化概率)",
        output: "加权求和 (输出结果)",
        analogy: "类比：在图书馆系统中检索书籍。"
      }
    }
  }
};