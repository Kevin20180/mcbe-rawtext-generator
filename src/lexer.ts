export interface Token {
	type: TokenType,
	content: string
}

export type TokenType = 'text' | 'translate_key';

function readEscape(code: string, i: number): { value: string, next: number } {
	const c = code[i + 1];
	switch(c) {
		case undefined:
			return { value: '\\', next: i };
		case 'n':
			return { value: '\n', next: i + 1 };
		case 'u': {
			const hex = code.slice(i + 2, i + 6);
			if(/^[0-9a-fA-F]{4}$/.test(hex)) {
				return { value: String.fromCharCode(parseInt(hex, 16)), next: i + 5 };
			}
			return { value: 'u', next: i + 1 };
		}
		default: // \\ -> \, \% -> %, etc.
			return { value: c, next: i + 1 };
	}
}

export function lexer(code: string): Token[] {
	let tokens: Token[] = [];
	let nextToken: Token = { type: 'text', content: '' }

	for(let i = 0; i < code.length; i++) {
		let char = code[i];

		if(char === '\\') {
			const { value, next } = readEscape(code, i);
			i = next;
			if(nextToken.type === 'translate_key') {
				tokens.push(nextToken);
				nextToken = { type: 'text', content: '' };
			}
			nextToken.content += value;
			continue;
		}

		switch(nextToken.type) {
			case 'text':
				switch(char) {
					case '%':
						if(nextToken.content.length > 0) tokens.push(nextToken);
						nextToken = { type: 'translate_key', content: '' }
						break;
					default:
						nextToken.content += char;
				}
				break;
			case 'translate_key':
				switch(char) {
					case ' ':
					case '[':
					case '\n':
						tokens.push(nextToken);
						nextToken = { type: 'text', content: '' }
					default:
						nextToken.content += char;
				}
				break;
		}
	}

	if(nextToken.content.length > 0) tokens.push(nextToken);

	return tokens;
}