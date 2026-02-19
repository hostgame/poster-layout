#!/usr/bin/env node

const { generatePoster } = require('./index');
const fs = require('fs');

async function run() {
  const configPath = process.argv[2];

  if (!configPath) {
    console.error('Provide config.json');
    process.exit(1);
  }

  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  await generatePoster(config);

  console.log('Poster generated!');
}

run();
