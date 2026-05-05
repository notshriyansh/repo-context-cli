#!/usr/bin/env node

const { program } = require("commander");

program
  .name("repocontext")
  .description("Export repo into LLM-friendly format")
  .option("-o, --output <file>", "output file", "repo-context.txt")
  .option("-f, --format <type>", "txt | md", "txt")
  .option("-c, --chunk", "enable chunking")
  .option("-t, --tokens <number>", "max tokens per chunk", "8000")
  .parse();

const options = program.opts();

require("../src/main")(options);
