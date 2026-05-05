function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

function chunkText(text, maxTokens = 8000) {
  const chunks = [];
  let current = "";

  const lines = text.split("\n");

  for (const line of lines) {
    const next = current + line + "\n";

    if (estimateTokens(next) > maxTokens) {
      chunks.push(current);
      current = line + "\n";
    } else {
      current = next;
    }
  }

  if (current) chunks.push(current);

  return chunks;
}

module.exports = chunkText;
