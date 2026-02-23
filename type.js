#!/usr/bin/env bun
const input = process.argv.slice(2).join(' ');
const n = parseFloat(input);
console.log(Number.isNaN(n) ? 'string' : 'number');
