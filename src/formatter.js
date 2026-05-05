function format(files, rootDir, type = "txt") {
  let output = "";

  for (const file of files) {
    const rel = file.relative;

    if (type === "md") {
      output += `\n\n## ${rel}\n\n\`\`\`\n${file.content}\n\`\`\`\n`;
    } else {
      output += `\n\n===== FILE: ${rel} =====\n\n${file.content}`;
    }
  }

  return output;
}

module.exports = format;
