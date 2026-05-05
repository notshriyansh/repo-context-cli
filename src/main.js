const fs = require("fs");
const path = require("path");
const walk = require("./walker");
const format = require("./formatter");
const chunkText = require("./chunker");

module.exports = function run(options) {
  const root = process.cwd();

  const rawFiles = walk(root);

  const files = rawFiles.map((f) => {
    const content = fs.readFileSync(f.path, "utf-8");

    return {
      relative: path.relative(root, f.path),
      content,
    };
  });

  const formatted = format(files, root, options.format);

  if (options.chunk) {
    const chunks = chunkText(formatted, Number(options.tokens));

    chunks.forEach((chunk, i) => {
      fs.writeFileSync(`chunk-${i + 1}.txt`, chunk);
    });

    console.log(` Generated ${chunks.length} chunks`);
  } else {
    fs.writeFileSync(options.output, formatted);
    console.log(` Output written to ${options.output}`);
  }
};
