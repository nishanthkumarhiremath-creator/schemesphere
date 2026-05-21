import { allSeedSchemes } from "../src/config/sampleSchemes";
import { hasOpenAiKey, openai, openaiModels } from "../src/lib/openai";

async function main() {
  if (!hasOpenAiKey()) {
    console.log("OPENAI_API_KEY is not set. Skipping embedding generation.");
    return;
  }
  for (const scheme of allSeedSchemes) {
    const input = `${scheme.name}\n${scheme.summary}\n${scheme.description}\n${scheme.tags.join(", ")}`;
    const embedding = await openai.embeddings.create({ model: openaiModels.embedding, input });
    console.log(`${scheme.slug}: ${embedding.data[0]?.embedding.length ?? 0} dimensions`);
  }
}

void main();
