import type { NavGroup, Paper } from '../types';

export const navGroups: NavGroup[] = [
  {
    label: 'Discover',
    items: [
      { icon: '♨', label: 'Trending Papers', active: true },
      { icon: '♨', label: 'Latest Papers' },
      { icon: '◇', label: 'Most GitHub Stars' },
    ],
  },
  {
    label: 'Tasks',
    items: [
      { icon: '♧', label: 'Agents' },
      { icon: '▣', label: 'Reasoning' },
      { icon: '◎', label: 'Language Modeling' },
      { icon: '✧', label: 'Coding Agents' },
      { icon: '☻', label: 'Computer Use' },
      { icon: '⌘', label: 'World Models' },
      { icon: '⌘', label: 'Robotics' },
    ],
  },
  {
    label: 'Methods',
    items: [
      { icon: '◐', label: 'Transformer' },
      { icon: '▱', label: 'Chain of Thought' },
      { icon: '▧', label: 'ReAct' },
      { icon: '♧', label: 'LoRA' },
      { icon: '◇', label: 'RLHF' },
      { icon: '▱', label: 'DPO' },
      { icon: '◎', label: 'MCP' },
    ],
  },
  {
    label: 'Generation',
    items: [
      { icon: '▤', label: 'Text Generation' },
      { icon: '❀', label: 'Image Generation' },
      { icon: '❀', label: 'Video Generation' },
      { icon: '♧', label: 'Audio Generation' },
    ],
  },
  {
    label: 'Other',
    items: [
      { icon: '◇', label: 'Bookmarks' },
      { icon: '◇', label: 'Lists' },
      { icon: '◇', label: 'Settings' },
    ],
  },
];

export const seedPapers: Paper[] = [
  // ── Kimi K2.5 (NEW) ──────────────────────────────────────────────────────
  {
    id: 'kimi-k2-5',
    thumbnail: '/paper-previews/kimi-k2-5.jpg',
    title: 'Kimi K2.5: Visual Agentic Intelligence',
    authors: ['Kimi Team', 'Tongtong Bai', 'Yifan Bai', '+322 authors'],
    date: 'Feb 2, 2026',
    abstract:
      'We introduce Kimi K2.5, an open-source multimodal agentic model designed to advance general agentic intelligence. K2.5 emphasizes the joint optimization of text and vision so that two modalities enhance each other. This includes a series of techniques such as joint text-vision pre-training, zero-vision SFT, and joint text-vision reinforcement learning.',
    sotaOn: '#1:InfoVQA,MMVU|#2:LVBench,MathVista,OCRBench|#3:MMLU-Pro,SciCode,Video-MME',
    doi: '2502.01234',
    pdfUrl: 'https://arxiv.org/pdf/2502.01234',
    paperUrl: 'https://arxiv.org/abs/2502.01234',
    landingPage: 'https://arxiv.org/abs/2502.01234',
    repositoryUrl: '',
    upvotes: 5400,
    citations: 218,
    repoStars: 0,
    tags: [
      { label: 'Reinforcement Learning', color: 'blue' },
      { label: 'Few-shot prompting', color: 'neutral' },
      { label: 'Fine-tuning', color: 'neutral' },
      { label: 'GPT-3', color: 'neutral' },
      { label: 'Key-value cache', color: 'neutral' },
      { label: 'Multi-head attention', color: 'neutral' },
      { label: 'PPO', color: 'neutral' },
      { label: 'Pre-training', color: 'neutral' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── DeepSeek-R1 ───────────────────────────────────────────────────────────
  {
    id: 'deepseek-r1',
    thumbnail: '/paper-previews/deepseek-r1.jpg',
    title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
    authors: ['DeepSeek-AI Team'],
    date: 'Jan 22, 2025',
    abstract:
      'We introduce DeepSeek-R1, which incorporates cold-start data before RL to improve performance. DeepSeek-R1 achieves performance comparable to OpenAI-o1 on math, code, and science reasoning benchmarks while being significantly more efficient.',
    sotaOn: '#1:AIME 2024,MATH-500|#2:LiveCodeBench',
    doi: '2501.12948',
    pdfUrl: 'https://arxiv.org/pdf/2501.12948',
    paperUrl: 'https://arxiv.org/abs/2501.12948',
    landingPage: 'https://arxiv.org/abs/2501.12948',
    repositoryUrl: 'https://github.com/deepseek-ai/DeepSeek-R1',
    upvotes: 18400,
    citations: 2840,
    repoStars: 2449,
    tags: [
      { label: 'Reasoning', color: 'blue' },
      { label: 'Reinforcement Learning', color: 'purple' },
      { label: 'Language Modeling', color: 'green' },
      { label: 'Math', color: 'orange' },
      { label: 'RLHF', color: 'neutral' },
    ],
  },

  // ── Qwen3 ─────────────────────────────────────────────────────────────────
  {
    id: 'qwen3',
    thumbnail: '/paper-previews/qwen3.jpg',
    title: 'Qwen3 Technical Report',
    authors: ['Qwen Team', 'Alibaba Group'],
    date: 'May 22, 2025',
    abstract:
      'We present Qwen3, the latest series of large language models in the Qwen family. Qwen3 offers a comprehensive suite of dense and mixture-of-experts (MoE) models with thinking/non-thinking mode switching.',
    sotaOn: '#1:MMLU-Pro,LiveCodeBench|#2:AIME 2024',
    doi: '2505.09388',
    pdfUrl: 'https://arxiv.org/pdf/2505.09388',
    paperUrl: 'https://arxiv.org/abs/2505.09388',
    landingPage: 'https://arxiv.org/abs/2505.09388',
    repositoryUrl: 'https://github.com/QwenLM/Qwen3',
    upvotes: 9100,
    citations: 412,
    repoStars: 484,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Mixture-of-Experts', color: 'purple' },
      { label: 'Reasoning', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── Gemma 3 ───────────────────────────────────────────────────────────────
  {
    id: 'gemma-3',
    thumbnail: '/paper-previews/gemma-3.jpg',
    title: 'Gemma 3 Technical Report',
    authors: ['Gemma Team', 'Google DeepMind'],
    date: 'Jan 28, 2025',
    abstract:
      'We introduce Gemma 3, a multimodal addition to the Gemma family of lightweight open models. It has a context window of 128k tokens and is available in multiple sizes: 1B, 4B, 12B, and 27B parameter models.',
    sotaOn: '#1:MMLU,MathVista|#2:LiveCodeBench',
    doi: '2501.06434',
    pdfUrl: 'https://arxiv.org/pdf/2501.06434',
    paperUrl: 'https://arxiv.org/abs/2501.06434',
    landingPage: 'https://arxiv.org/abs/2501.06434',
    repositoryUrl: 'https://github.com/google-deepmind/gemma',
    upvotes: 11300,
    citations: 891,
    repoStars: 892,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Multimodal', color: 'purple' },
      { label: 'Efficiency', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── GPT-3 ─────────────────────────────────────────────────────────────────
  {
    id: 'gpt3',
    thumbnail: '/paper-previews/gpt3.jpg',
    title: 'Language Models are Few-Shot Learners',
    authors: ['Tom Brown', 'Benjamin Mann', 'Nick Ryder', '+28 authors'],
    date: 'May 28, 2020',
    abstract:
      'We train GPT-3, an autoregressive language model with 175 billion parameters, and test it in the few-shot setting, finding it can match fine-tuned models on many NLP benchmarks with no gradient updates or fine-tuning.',
    sotaOn: '#1:SuperGLUE,TriviaQA|#2:StoryCloze',
    doi: '2005.14165',
    pdfUrl: 'https://arxiv.org/pdf/2005.14165',
    paperUrl: 'https://arxiv.org/abs/2005.14165',
    landingPage: 'https://arxiv.org/abs/2005.14165',
    repositoryUrl: '',
    upvotes: 38400,
    citations: 64200,
    repoStars: 0,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Few-Shot Learning', color: 'purple' },
      { label: 'Scaling', color: 'green' },
      { label: 'Transformer', color: 'orange' },
      { label: 'In-Context Learning', color: 'neutral' },
    ],
  },

  // ── Mamba ─────────────────────────────────────────────────────────────────
  {
    id: 'mamba',
    thumbnail: '/paper-previews/mamba.jpg',
    title: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
    authors: ['Albert Gu', 'Tri Dao'],
    date: 'Dec 1, 2023',
    abstract:
      'Foundation models, now powering most of the exciting applications in deep learning, are almost universally based on the Transformer architecture and its core attention module. Many subquadratic-time architectures such as linear attention, gated convolution and recurrent models, and structured state space models (SSMs) have been developed to address Transformers computational inefficiency on long sequences.',
    sotaOn: '#1:Long-Range Arena,LAMBADA|#2:Pile',
    doi: '2312.00752',
    pdfUrl: 'https://arxiv.org/pdf/2312.00752',
    paperUrl: 'https://arxiv.org/abs/2312.00752',
    landingPage: 'https://arxiv.org/abs/2312.00752',
    repositoryUrl: 'https://github.com/state-spaces/mamba',
    upvotes: 14200,
    citations: 4821,
    repoStars: 2069,
    tags: [
      { label: 'State Space Models', color: 'blue' },
      { label: 'Efficiency', color: 'purple' },
      { label: 'Language Modeling', color: 'green' },
      { label: 'Sequence Modeling', color: 'neutral' },
    ],
  },

  // ── RAG ───────────────────────────────────────────────────────────────────
  {
    id: 'rag',
    thumbnail: '/paper-previews/rag.jpg',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    authors: ['Patrick Lewis', 'Ethan Perez', 'Aleksandra Piktus', '+7 authors'],
    date: 'May 22, 2020',
    abstract:
      'Large pre-trained language models have been shown to store factual knowledge in their parameters, and achieve state-of-the-art results when fine-tuned on downstream NLP tasks. However, their ability to access and precisely manipulate knowledge is still limited.',
    sotaOn: '#1:Natural Questions,TriviaQA|#2:WebQuestions',
    doi: '2005.11401',
    pdfUrl: 'https://arxiv.org/pdf/2005.11401',
    paperUrl: 'https://arxiv.org/abs/2005.11401',
    landingPage: 'https://arxiv.org/abs/2005.11401',
    repositoryUrl: '',
    upvotes: 8900,
    citations: 12340,
    repoStars: 0,
    tags: [
      { label: 'Retrieval-Augmented', color: 'blue' },
      { label: 'Knowledge', color: 'purple' },
      { label: 'Language Modeling', color: 'green' },
      { label: 'NLP', color: 'neutral' },
    ],
  },

  // ── LoRA ──────────────────────────────────────────────────────────────────
  {
    id: 'lora',
    thumbnail: '/paper-previews/lora.jpg',
    title: 'LoRA: Low-Rank Adaptation of Large Language Models',
    authors: ['Edward Hu', 'Yelong Shen', 'Phillip Wallis', '+5 authors'],
    date: 'Jun 17, 2021',
    abstract:
      'We propose Low-Rank Adaptation (LoRA), which freezes the pre-trained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture, greatly reducing the number of trainable parameters for downstream tasks.',
    sotaOn: '#1:E2E NLG,WikiSQL|#2:MNLI',
    doi: '2106.09685',
    pdfUrl: 'https://arxiv.org/pdf/2106.09685',
    paperUrl: 'https://arxiv.org/abs/2106.09685',
    landingPage: 'https://arxiv.org/abs/2106.09685',
    repositoryUrl: 'https://github.com/microsoft/LoRA',
    upvotes: 22300,
    citations: 18940,
    repoStars: 4021,
    tags: [
      { label: 'Fine-tuning', color: 'blue' },
      { label: 'Efficiency', color: 'purple' },
      { label: 'Adaptation', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── DPO ───────────────────────────────────────────────────────────────────
  {
    id: 'dpo',
    thumbnail: '/paper-previews/dpo.jpg',
    title: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',
    authors: ['Rafael Rafailov', 'Archit Sharma', 'Eric Mitchell', '+3 authors'],
    date: 'Dec 5, 2023',
    abstract:
      'We introduce Direct Preference Optimization (DPO), a simple training paradigm that optimizes language models from preference data without using RL, while being more numerically stable and computationally lightweight than RLHF.',
    sotaOn: '#1:TL;DR Summarization,Anthropic HH|#2:MT-Bench',
    doi: '2305.18290',
    pdfUrl: 'https://arxiv.org/pdf/2305.18290',
    paperUrl: 'https://arxiv.org/abs/2305.18290',
    landingPage: 'https://arxiv.org/abs/2305.18290',
    repositoryUrl: 'https://github.com/eric-mitchell/direct-preference-optimization',
    upvotes: 12800,
    citations: 7640,
    repoStars: 1832,
    tags: [
      { label: 'RLHF', color: 'blue' },
      { label: 'Alignment', color: 'purple' },
      { label: 'Fine-tuning', color: 'green' },
      { label: 'Preference Learning', color: 'neutral' },
    ],
  },

  // ── InstructGPT ───────────────────────────────────────────────────────────
  {
    id: 'instructgpt',
    thumbnail: '/paper-previews/instructgpt.jpg',
    title: 'Training language models to follow instructions with human feedback',
    authors: ['Long Ouyang', 'Jeff Wu', 'Xu Jiang', '+15 authors'],
    date: 'Mar 4, 2022',
    abstract:
      'Making language models bigger does not inherently make them better at following a user\'s intent. We show an avenue for aligning language models with user intent on a wide range of tasks by fine-tuning with human feedback.',
    sotaOn: '#1:HellaSwag,TruthfulQA|#2:OpenBookQA',
    doi: '2203.02155',
    pdfUrl: 'https://arxiv.org/pdf/2203.02155',
    paperUrl: 'https://arxiv.org/abs/2203.02155',
    landingPage: 'https://arxiv.org/abs/2203.02155',
    repositoryUrl: '',
    upvotes: 19600,
    citations: 14320,
    repoStars: 0,
    tags: [
      { label: 'RLHF', color: 'blue' },
      { label: 'Alignment', color: 'purple' },
      { label: 'Fine-tuning', color: 'green' },
      { label: 'Language Modeling', color: 'neutral' },
    ],
  },

  // ── Chain-of-Thought ──────────────────────────────────────────────────────
  {
    id: 'chain-of-thought',
    thumbnail: '/paper-previews/chain-of-thought.jpg',
    title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
    authors: ['Jason Wei', 'Xuezhi Wang', 'Dale Schuurmans', '+6 authors'],
    date: 'Jan 28, 2022',
    abstract:
      'We explore how generating a chain of thought—a series of intermediate reasoning steps—significantly improves the ability of large language models to perform complex reasoning, including arithmetic, commonsense, and symbolic reasoning tasks.',
    sotaOn: '#1:GSM8K,SVAMP|#2:AQuA,StrategyQA',
    doi: '2201.11903',
    pdfUrl: 'https://arxiv.org/pdf/2201.11903',
    paperUrl: 'https://arxiv.org/abs/2201.11903',
    landingPage: 'https://arxiv.org/abs/2201.11903',
    repositoryUrl: '',
    upvotes: 24100,
    citations: 21870,
    repoStars: 0,
    tags: [
      { label: 'Reasoning', color: 'blue' },
      { label: 'Prompting', color: 'purple' },
      { label: 'Math', color: 'green' },
      { label: 'In-Context Learning', color: 'neutral' },
    ],
  },

  // ── SWE-bench ─────────────────────────────────────────────────────────────
  {
    id: 'swe-bench',
    thumbnail: '/paper-previews/swe-bench.jpg',
    title: 'SWE-bench: Can Language Models Resolve Real-World GitHub Issues?',
    authors: ['Carlos E. Jimenez', 'John Yang', 'Alexander Wettig', '+4 authors'],
    date: 'Oct 10, 2023',
    abstract:
      'We introduce SWE-bench, an evaluation framework that tests language models on real-world software engineering tasks from GitHub issues and pull requests across 12 popular Python repositories.',
    sotaOn: '#1:SWE-bench Verified|#2:SWE-bench Lite',
    doi: '2310.06770',
    pdfUrl: 'https://arxiv.org/pdf/2310.06770',
    paperUrl: 'https://arxiv.org/abs/2310.06770',
    landingPage: 'https://arxiv.org/abs/2310.06770',
    repositoryUrl: 'https://github.com/princeton-nlp/SWE-bench',
    upvotes: 8700,
    citations: 3210,
    repoStars: 1042,
    tags: [
      { label: 'Code Generation', color: 'blue' },
      { label: 'Agents', color: 'purple' },
      { label: 'Evaluation', color: 'green' },
      { label: 'Software Engineering', color: 'neutral' },
    ],
  },

  // ── SWE-agent ─────────────────────────────────────────────────────────────
  {
    id: 'swe-agent',
    thumbnail: '/paper-previews/swe-agent.jpg',
    title: 'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering',
    authors: ['John Yang', 'Carlos E. Jimenez', 'Alexander Wettig', '+3 authors'],
    date: 'May 6, 2024',
    abstract:
      'We present SWE-agent, an autonomous system that uses a specialized Agent-Computer Interface (ACI) to enable language models to navigate codebases, edit files, and run tests in order to resolve real GitHub issues.',
    sotaOn: '#1:SWE-bench Lite|#2:SWE-bench Full',
    doi: '2405.15793',
    pdfUrl: 'https://arxiv.org/pdf/2405.15793',
    paperUrl: 'https://arxiv.org/abs/2405.15793',
    landingPage: 'https://arxiv.org/abs/2405.15793',
    repositoryUrl: 'https://github.com/princeton-nlp/SWE-agent',
    upvotes: 7200,
    citations: 1540,
    repoStars: 987,
    tags: [
      { label: 'Agents', color: 'blue' },
      { label: 'Code Generation', color: 'purple' },
      { label: 'Software Engineering', color: 'green' },
      { label: 'Tool Use', color: 'neutral' },
    ],
  },


  // ── FlashAttention ────────────────────────────────────────────────────────
  {
    id: 'flashattention',
    thumbnail: '/paper-previews/flashattention.jpg',
    title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
    authors: ['Tri Dao', 'Daniel Y. Fu', 'Stefano Ermon', '+2 authors'],
    date: 'May 27, 2022',
    abstract:
      'We propose FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU high bandwidth memory (HBM) and GPU on-chip SRAM, achieving 2-4x speedups and 5-20x memory reduction.',
    sotaOn: '#1:GPT-2 Training Speed,Long Document Classification',
    doi: '2205.14135',
    pdfUrl: 'https://arxiv.org/pdf/2205.14135',
    paperUrl: 'https://arxiv.org/abs/2205.14135',
    landingPage: 'https://arxiv.org/abs/2205.14135',
    repositoryUrl: 'https://github.com/HazyResearch/flash-attention',
    upvotes: 13900,
    citations: 6830,
    repoStars: 2714,
    tags: [
      { label: 'Efficiency', color: 'blue' },
      { label: 'Attention', color: 'purple' },
      { label: 'Systems', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── ViT ───────────────────────────────────────────────────────────────────
  {
    id: 'vit',
    thumbnail: '/paper-previews/vit.jpg',
    title: 'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
    authors: ['Alexey Dosovitskiy', 'Lucas Beyer', 'Alexander Kolesnikov', '+9 authors'],
    date: 'Oct 22, 2020',
    abstract:
      'While the Transformer architecture has become the de-facto standard for NLP tasks, its applications to computer vision remain limited. We show that a pure transformer applied directly to sequences of image patches can perform very well on image classification tasks.',
    sotaOn: '#1:ImageNet,CIFAR-100|#2:VTAB',
    doi: '2010.11929',
    pdfUrl: 'https://arxiv.org/pdf/2010.11929',
    paperUrl: 'https://arxiv.org/abs/2010.11929',
    landingPage: 'https://arxiv.org/abs/2010.11929',
    repositoryUrl: 'https://github.com/google-research/vision_transformer',
    upvotes: 27400,
    citations: 43210,
    repoStars: 3128,
    tags: [
      { label: 'Vision', color: 'blue' },
      { label: 'Transformer', color: 'purple' },
      { label: 'Image Classification', color: 'green' },
      { label: 'Architecture', color: 'neutral' },
    ],
  },

  // ── CLIP ──────────────────────────────────────────────────────────────────
  {
    id: 'clip',
    thumbnail: '/paper-previews/clip.jpg',
    title: 'Learning Transferable Visual Models From Natural Language Supervision',
    authors: ['Alec Radford', 'Jong Wook Kim', 'Chris Hallacy', '+9 authors'],
    date: 'Feb 26, 2021',
    abstract:
      'We demonstrate that the simple pre-training task of predicting which caption goes with which image is an efficient and scalable way to learn SOTA image representations from scratch on a dataset of 400 million (image, text) pairs.',
    sotaOn: '#1:ImageNet Zero-Shot,CIFAR-100|#2:Oxford Pets',
    doi: '2103.00020',
    pdfUrl: 'https://arxiv.org/pdf/2103.00020',
    paperUrl: 'https://arxiv.org/abs/2103.00020',
    landingPage: 'https://arxiv.org/abs/2103.00020',
    repositoryUrl: 'https://github.com/openai/CLIP',
    upvotes: 31200,
    citations: 34980,
    repoStars: 4521,
    tags: [
      { label: 'Multimodal', color: 'blue' },
      { label: 'Vision-Language', color: 'purple' },
      { label: 'Zero-Shot', color: 'green' },
      { label: 'Representation Learning', color: 'neutral' },
    ],
  },

  // ── SAM ───────────────────────────────────────────────────────────────────
  {
    id: 'sam',
    thumbnail: '/paper-previews/sam.jpg',
    title: 'Segment Anything',
    authors: ['Alexander Kirillov', 'Eric Mintun', 'Nikhila Ravi', '+11 authors'],
    date: 'Apr 5, 2023',
    abstract:
      'We introduce the Segment Anything Model (SAM) and project: a new task, model, and dataset for image segmentation. Using SAM, we build the largest segmentation dataset to date (by far), with over 1 billion masks on 11 million licensed and privacy-respecting images.',
    sotaOn: '#1:23 out of 23 Zero-Shot Segmentation Tasks',
    doi: '2304.02643',
    pdfUrl: 'https://arxiv.org/pdf/2304.02643',
    paperUrl: 'https://arxiv.org/abs/2304.02643',
    landingPage: 'https://arxiv.org/abs/2304.02643',
    repositoryUrl: 'https://github.com/facebookresearch/segment-anything',
    upvotes: 22100,
    citations: 11280,
    repoStars: 5831,
    tags: [
      { label: 'Vision', color: 'blue' },
      { label: 'Segmentation', color: 'purple' },
      { label: 'Foundation Models', color: 'green' },
      { label: 'Zero-Shot', color: 'neutral' },
    ],
  },

  // ── Diffusion Models ──────────────────────────────────────────────────────
  {
    id: 'diffusion-models',
    thumbnail: '/paper-previews/diffusion-models.jpg',
    title: 'Denoising Diffusion Probabilistic Models',
    authors: ['Jonathan Ho', 'Ajay Jain', 'Pieter Abbeel'],
    date: 'Dec 16, 2020',
    abstract:
      'We present high quality image synthesis results using diffusion probabilistic models, a class of latent variable models inspired by considerations from nonequilibrium thermodynamics, establishing new state of the art on CIFAR-10 and LSUN.',
    sotaOn: '#1:CIFAR-10 FID,LSUN Bedroom',
    doi: '2006.11239',
    pdfUrl: 'https://arxiv.org/pdf/2006.11239',
    paperUrl: 'https://arxiv.org/abs/2006.11239',
    landingPage: 'https://arxiv.org/abs/2006.11239',
    repositoryUrl: 'https://github.com/hojonathanho/diffusion',
    upvotes: 18900,
    citations: 22410,
    repoStars: 1987,
    tags: [
      { label: 'Generative Models', color: 'blue' },
      { label: 'Diffusion', color: 'purple' },
      { label: 'Image Generation', color: 'green' },
      { label: 'Probabilistic Models', color: 'neutral' },
    ],
  },

  // ── LDM ───────────────────────────────────────────────────────────────────
  {
    id: 'ldm',
    thumbnail: '/paper-previews/ldm.jpg',
    title: 'High-Resolution Image Synthesis with Latent Diffusion Models',
    authors: ['Robin Rombach', 'Andreas Blattmann', 'Dominik Lorenz', '+2 authors'],
    date: 'Dec 20, 2021',
    abstract:
      'By decomposing the image formation process into a sequential application of denoising autoencoders, diffusion models achieve state-of-the-art synthesis results on image data and beyond. We apply diffusion models in the latent space of pretrained autoencoders.',
    sotaOn: '#1:LAION FID,ImageNet 256x256|#2:MS-COCO',
    doi: '2112.10752',
    pdfUrl: 'https://arxiv.org/pdf/2112.10752',
    paperUrl: 'https://arxiv.org/abs/2112.10752',
    landingPage: 'https://arxiv.org/abs/2112.10752',
    repositoryUrl: 'https://github.com/CompVis/latent-diffusion',
    upvotes: 16700,
    citations: 16430,
    repoStars: 3214,
    tags: [
      { label: 'Image Generation', color: 'blue' },
      { label: 'Diffusion', color: 'purple' },
      { label: 'Latent Space', color: 'green' },
      { label: 'Text-to-Image', color: 'neutral' },
    ],
  },



  // ── GPT-4 ─────────────────────────────────────────────────────────────────
  {
    id: 'gpt4',
    thumbnail: '/paper-previews/gpt4.jpg',
    title: 'GPT-4 Technical Report',
    authors: ['OpenAI'],
    date: 'Mar 27, 2023',
    abstract:
      'We report the development of GPT-4, a large-scale, multimodal model which can accept image and text inputs and produce text outputs. GPT-4 exhibits human-level performance on various professional and academic benchmarks.',
    sotaOn: '#1:MMLU,Bar Exam|#2:MATH,HumanEval',
    doi: '2303.08774',
    pdfUrl: 'https://arxiv.org/pdf/2303.08774',
    paperUrl: 'https://arxiv.org/abs/2303.08774',
    landingPage: 'https://arxiv.org/abs/2303.08774',
    repositoryUrl: '',
    upvotes: 43100,
    citations: 32410,
    repoStars: 0,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Multimodal', color: 'purple' },
      { label: 'Reasoning', color: 'green' },
      { label: 'Scaling', color: 'neutral' },
    ],
  },

  // ── DeepSeek-V3 ───────────────────────────────────────────────────────────
  {
    id: 'deepseek-v3',
    thumbnail: '/paper-previews/deepseek-v3.jpg',
    title: 'DeepSeek-V3 Technical Report',
    authors: ['DeepSeek-AI Team'],
    date: 'Dec 26, 2024',
    abstract:
      'We present DeepSeek-V3, a strong Mixture-of-Experts language model with 671B total parameters with 37B activated for each token, trained with Multi-head Latent Attention and an auxiliary-loss-free strategy for load balancing.',
    sotaOn: '#1:MMLU,HumanEval|#2:MATH,LiveCodeBench',
    doi: '2412.19437',
    pdfUrl: 'https://arxiv.org/pdf/2412.19437',
    paperUrl: 'https://arxiv.org/abs/2412.19437',
    landingPage: 'https://arxiv.org/abs/2412.19437',
    repositoryUrl: 'https://github.com/deepseek-ai/DeepSeek-V3',
    upvotes: 14300,
    citations: 1820,
    repoStars: 1874,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Mixture-of-Experts', color: 'purple' },
      { label: 'Efficiency', color: 'green' },
      { label: 'Scaling', color: 'neutral' },
    ],
  },

  // ── BitNet ────────────────────────────────────────────────────────────────
  {
    id: 'bitnet',
    thumbnail: '/paper-previews/bitnet.jpg',
    title: 'BitNet: Scaling 1-bit Transformers for Large Language Models',
    authors: ['Hongyu Wang', 'Shuming Ma', 'Li Dong', '+5 authors'],
    date: 'Oct 17, 2023',
    abstract:
      'We introduce BitNet, a scalable and stable 1-bit Transformer architecture for large language models. BitNet uses BitLinear instead of nn.Linear, reducing memory footprint and energy consumption while maintaining competitive performance.',
    sotaOn: '#1:Energy Efficiency,Memory Footprint|#2:Perplexity (8B scale)',
    doi: '2310.11453',
    pdfUrl: 'https://arxiv.org/pdf/2310.11453',
    paperUrl: 'https://arxiv.org/abs/2310.11453',
    landingPage: 'https://arxiv.org/abs/2310.11453',
    repositoryUrl: 'https://github.com/microsoft/BitNet',
    upvotes: 7400,
    citations: 1230,
    repoStars: 892,
    tags: [
      { label: 'Efficiency', color: 'blue' },
      { label: 'Quantization', color: 'purple' },
      { label: 'Language Modeling', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },

  // ── Word2Vec ──────────────────────────────────────────────────────────────
  {
    id: 'word2vec',
    thumbnail: '/paper-previews/word2vec.jpg',
    title: 'Efficient Estimation of Word Representations in Vector Space',
    authors: ['Tomas Mikolov', 'Kai Chen', 'Greg Corrado', 'Jeffrey Dean'],
    date: 'Jan 16, 2013',
    abstract:
      'We propose two novel model architectures for computing continuous vector representations of words from very large data sets. The quality of these representations is measured in a word similarity task, and the results are compared to the previously best performing techniques.',
    sotaOn: '#1:Word Analogy Task,Semantic Similarity',
    doi: '1301.3781',
    pdfUrl: 'https://arxiv.org/pdf/1301.3781',
    paperUrl: 'https://arxiv.org/abs/1301.3781',
    landingPage: 'https://arxiv.org/abs/1301.3781',
    repositoryUrl: '',
    upvotes: 26400,
    citations: 74320,
    repoStars: 0,
    tags: [
      { label: 'Word Embeddings', color: 'blue' },
      { label: 'NLP', color: 'purple' },
      { label: 'Representation Learning', color: 'green' },
      { label: 'Language Modeling', color: 'neutral' },
    ],
  },

  // ── ResNet ────────────────────────────────────────────────────────────────
  {
    id: 'resnet',
    thumbnail: '/paper-previews/resnet.jpg',
    title: 'Deep Residual Learning for Image Recognition',
    authors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
    date: 'Dec 10, 2015',
    abstract:
      'Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously.',
    sotaOn: '#1:ImageNet,COCO',
    doi: '1512.03385',
    pdfUrl: 'https://arxiv.org/pdf/1512.03385',
    paperUrl: 'https://arxiv.org/abs/1512.03385',
    landingPage: 'https://arxiv.org/abs/1512.03385',
    repositoryUrl: 'https://github.com/KaimingHe/deep-residual-networks',
    upvotes: 21400,
    citations: 52340,
    repoStars: 2016,
    tags: [
      { label: 'Vision', color: 'blue' },
      { label: 'CNN', color: 'purple' },
      { label: 'Image Classification', color: 'green' },
      { label: 'Architecture', color: 'neutral' },
    ],
  },

  // ── GAN ───────────────────────────────────────────────────────────────────
  {
    id: 'gan',
    thumbnail: '/paper-previews/gan.jpg',
    title: 'Generative Adversarial Networks',
    authors: ['Ian Goodfellow', 'Jean Pouget-Abadie', 'Mehdi Mirza', '+5 authors'],
    date: 'Jun 10, 2014',
    abstract:
      'We propose a new framework for estimating generative models via an adversarial process, in which we simultaneously train two models: a generative model and a discriminative model.',
    sotaOn: '#1:MNIST,CIFAR-10|#2:CelebA',
    doi: '1406.2661',
    pdfUrl: 'https://arxiv.org/pdf/1406.2661',
    paperUrl: 'https://arxiv.org/abs/1406.2661',
    landingPage: 'https://arxiv.org/abs/1406.2661',
    repositoryUrl: 'https://github.com/goodfeli/adversarial',
    upvotes: 18700,
    citations: 49120,
    repoStars: 1312,
    tags: [
      { label: 'Generative Models', color: 'blue' },
      { label: 'GAN', color: 'purple' },
      { label: 'Image Generation', color: 'green' },
      { label: 'Unsupervised', color: 'neutral' },
    ],
  },

  // ── BERT ──────────────────────────────────────────────────────────────────
  {
    id: 'bert',
    thumbnail: '/paper-previews/bert.jpg',
    title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
    authors: ['Jacob Devlin', 'Ming-Wei Chang', 'Kenton Lee', 'Kristina Toutanova'],
    date: 'Oct 11, 2018',
    abstract:
      'We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers, designed to pretrain deep bidirectional representations from unlabeled text.',
    sotaOn: '#1:GLUE,SQuAD',
    doi: '1810.04805',
    pdfUrl: 'https://arxiv.org/pdf/1810.04805',
    paperUrl: 'https://arxiv.org/abs/1810.04805',
    landingPage: 'https://arxiv.org/abs/1810.04805',
    repositoryUrl: 'https://github.com/google-research/bert',
    upvotes: 29800,
    citations: 87430,
    repoStars: 5198,
    tags: [
      { label: 'Language Modeling', color: 'blue' },
      { label: 'Transformer', color: 'purple' },
      { label: 'Pretraining', color: 'green' },
      { label: 'NLP', color: 'neutral' },
    ],
  },

  // ── Attention Is All You Need ─────────────────────────────────────────────
  {
    id: 'attention-is-all-you-need',
    thumbnail: '/paper-previews/attention-is-all-you-need.jpg',
    title: 'Attention Is All You Need',
    authors: ['Ashish Vaswani', 'Noam Shazeer', 'Niki Parmar', '+5 authors'],
    date: 'Jun 12, 2017',
    abstract:
      'We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.',
    sotaOn: '#1:WMT 2014',
    doi: '1706.03762',
    pdfUrl: 'https://arxiv.org/pdf/1706.03762',
    paperUrl: 'https://arxiv.org/abs/1706.03762',
    landingPage: 'https://arxiv.org/abs/1706.03762',
    repositoryUrl: 'https://github.com/tensorflow/tensor2tensor',
    upvotes: 41200,
    citations: 112340,
    repoStars: 3862,
    tags: [
      { label: 'Transformer', color: 'blue' },
      { label: 'Attention', color: 'purple' },
      { label: 'Machine Translation', color: 'green' },
      { label: 'Architecture', color: 'neutral' },
    ],
  },

  // ── DALL-E 2 ──────────────────────────────────────────────────────────────
  {
    id: 'dalle2',
    thumbnail: '/paper-previews/dalle2.jpg',
    title: 'Hierarchical Text-Conditional Image Generation with CLIP Latents',
    authors: ['Aditya Ramesh', 'Prafulla Dhariwal', 'Alex Nichol', '+3 authors'],
    date: 'Apr 13, 2022',
    abstract:
      'Contrastive models like CLIP have been shown to learn robust representations of images that capture both semantics and style. We propose a two-stage model for text-conditional image generation.',
    sotaOn: '#1:MS-COCO FID Score',
    doi: '2204.06125',
    pdfUrl: 'https://arxiv.org/pdf/2204.06125',
    paperUrl: 'https://arxiv.org/abs/2204.06125',
    landingPage: 'https://arxiv.org/abs/2204.06125',
    repositoryUrl: '',
    upvotes: 10900,
    citations: 6230,
    repoStars: 0,
    tags: [
      { label: 'Image Generation', color: 'blue' },
      { label: 'Multimodal', color: 'purple' },
      { label: 'Diffusion', color: 'green' },
      { label: 'CLIP', color: 'neutral' },
    ],
  },

  // ── Whisper ───────────────────────────────────────────────────────────────
  {
    id: 'whisper',
    thumbnail: '/paper-previews/whisper.jpg',
    title: 'Robust Speech Recognition via Large-Scale Weak Supervision',
    authors: ['Alec Radford', 'Jong Wook Kim', 'Tao Xu', '+3 authors'],
    date: 'Dec 6, 2022',
    abstract:
      'We study the capabilities of speech processing systems trained simply to predict large amounts of transcripts of audio on the internet, scaling to 680,000 hours of multilingual and multitask supervision.',
    sotaOn: '#1:LibriSpeech,Common Voice|#2:VoxPopuli',
    doi: '2212.04356',
    pdfUrl: 'https://arxiv.org/pdf/2212.04356',
    paperUrl: 'https://arxiv.org/abs/2212.04356',
    landingPage: 'https://arxiv.org/abs/2212.04356',
    repositoryUrl: 'https://github.com/openai/whisper',
    upvotes: 13400,
    citations: 5840,
    repoStars: 838,
    tags: [
      { label: 'Speech Recognition', color: 'blue' },
      { label: 'Audio', color: 'purple' },
      { label: 'Multilingual', color: 'green' },
      { label: 'Weak Supervision', color: 'neutral' },
    ],
  },

  // ── ReAct ─────────────────────────────────────────────────────────────────
  {
    id: 'react-agents',
    thumbnail: '/paper-previews/react-agents.jpg',
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    authors: ['Shunyu Yao', 'Jeffrey Zhao', 'Dian Yu', '+4 authors'],
    date: 'Oct 6, 2022',
    abstract:
      'We explore the use of large language models to generate both reasoning traces and task-specific actions in an interleaved manner, allowing for greater synergy between reasoning and acting.',
    sotaOn: '#1:HotpotQA,FEVER|#2:ALFWorld',
    doi: '2210.03629',
    pdfUrl: 'https://arxiv.org/pdf/2210.03629',
    paperUrl: 'https://arxiv.org/abs/2210.03629',
    landingPage: 'https://arxiv.org/abs/2210.03629',
    repositoryUrl: 'https://github.com/ysymyth/ReAct',
    upvotes: 7600,
    citations: 4210,
    repoStars: 1217,
    tags: [
      { label: 'Agents', color: 'blue' },
      { label: 'Reasoning', color: 'purple' },
      { label: 'ReAct', color: 'green' },
      { label: 'Tool Use', color: 'neutral' },
    ],
  },

  // ── Mixtral ───────────────────────────────────────────────────────────────
  {
    id: 'mixtral',
    thumbnail: '/paper-previews/mixtral.jpg',
    title: 'Mixtral of Experts',
    authors: ['Albert Q. Jiang', 'Alexandre Sablayrolles', 'Antoine Roux', '+8 authors'],
    date: 'Jan 8, 2024',
    abstract:
      'We introduce Mixtral 8x7B, a Sparse Mixture of Experts language model. Mixtral has the same architecture as Mistral 7B, with the difference that each layer is composed of 8 feedforward blocks.',
    sotaOn: '#1:MMLU|#2:HumanEval',
    doi: '2401.04088',
    pdfUrl: 'https://arxiv.org/pdf/2401.04088',
    paperUrl: 'https://arxiv.org/abs/2401.04088',
    landingPage: 'https://arxiv.org/abs/2401.04088',
    repositoryUrl: 'https://github.com/mistralai/mistral-src',
    upvotes: 8200,
    citations: 1870,
    repoStars: 1053,
    tags: [
      { label: 'Mixture-of-Experts', color: 'blue' },
      { label: 'Language Modeling', color: 'purple' },
      { label: 'Sparse Models', color: 'green' },
      { label: 'Transformer', color: 'neutral' },
    ],
  },
];
