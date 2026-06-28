This folder must contain real first-page preview images for each paper,
referenced directly by `src/data/staticData.ts` via each paper's `thumbnail` field.

No code (PDF.js, runtime fetching, API rendering) loads these — they are
plain static assets served by Vite, e.g. `<img src="/paper-previews/deepseek-r1.jpg" />`.

Required files (exact names, one per paper):

deepseek-r1.jpg
qwen3.jpg
llama-3.jpg
gemma-3.jpg
mamba.jpg
rag.jpg
lora.jpg
chain-of-thought.jpg
dpo.jpg
sam.jpg
swe-bench.jpg
deepseek-v3.jpg
bitnet.jpg
flashattention.jpg
swe-agent.jpg
clip.jpg
gpt4.jpg
alphafold2.jpg
vit.jpg
diffusion-models.jpg
instructgpt.jpg
word2vec.jpg
resnet.jpg
gan.jpg
bert.jpg
attention-is-all-you-need.jpg
dalle2.jpg
whisper.jpg
react-agents.jpg
mixtral.jpg

Drop the real first-page preview image for each paper into this folder
under the exact filename above and it will render immediately — no
further code changes are needed.
