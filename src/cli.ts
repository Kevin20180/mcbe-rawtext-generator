import * as readline from 'readline';
import { toRawTextJSON } from './parser.js';

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
})

console.log('MCBE RawText Generator v0.1.0');
console.log('Enter text below to convert it to rawtext.');

rl.on('line', (line) => {
	let result = toRawTextJSON(line);
	console.log(result);

	process.stdout.write('> ');
})

process.stdout.write('> ');