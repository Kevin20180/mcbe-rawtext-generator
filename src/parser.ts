import { lexer, type Token, type TokenType } from "./lexer.js"
import type { RawMessage, RawText } from "./rawtext.js"

export const resolvers: Record<TokenType, ResolverFn> = {
	'text': (token) => {
		return { text: token.content }
	},
	'translate_key': (token) => {
		return { translate: token.content }
	}
}

export type ResolverFn = (token: Token) => RawMessage;

export function parse(tokens: Token[]): RawText {
	let rawtext: RawMessage[] = [];

	for(const token of tokens) {
		const resolverFn = resolvers[token.type];
		const resolverResult = resolverFn(token);
		rawtext.push(resolverResult);
	}

	return { rawtext }
}

export function escapeUnicode(json: string): string {
	return json.replace(/[\u0080-\uffff]/g, (c) =>
		'\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')
	);
}

export function toRawText(code: string): RawText {
	return parse(lexer(code));
}

export function rawTextToJSON(rawtext: RawText | RawMessage) {
	return escapeUnicode(JSON.stringify(rawtext));
}

export function toRawTextJSON(code: string): string {
	return rawTextToJSON(toRawText(code));
}