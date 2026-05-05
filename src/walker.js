const fs = require("fs");
const path = require("path");
const ignore = require("ignore");

const DEFAULT_IGNORE = [
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
];

function loadIgnoreFile(root) {
  const ig = ignore();

  ig.add(DEFAULT_IGNORE);

  const ignorePath = path.join(root, ".repocontextignore");

  if (fs.existsSync(ignorePath)) {
    const content = fs.readFileSync(ignorePath, "utf-8");
    ig.add(content);
  }

  return ig;
}

function walk(dir, ig, root, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const full = path.join(dir, file);
    const relative = path.relative(root, full);

    if (ig.ignores(relative)) continue;

    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      walk(full, ig, root, fileList);
    } else {
      fileList.push({
        path: full,
        relative,
        size: stat.size,
      });
    }
  }

  return fileList;
}

module.exports = function (root) {
  const ig = loadIgnoreFile(root);
  return walk(root, ig, root);
};
