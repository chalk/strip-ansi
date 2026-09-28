import ansiRegex from 'ansi-regex';

const regex = ansiRegex();

export default function stripAnsi(string) {
	if (typeof string !== 'string') {
		throw new TypeError(`Expected a \`string\`, got \`${typeof string}\``);
	}

	// Fast path: ANSI codes require ESC (7-bit), CSI (8-bit), or OSC (8-bit) introducer, or ST (8-bit) terminator. Checking for ST covers the 8-bit DCS, SOS, PM, and APC introducers, as without ESC, only ST can terminate them.
	// Even though the regex is global, we don't need to reset the `.lastIndex`
	// because unlike `.exec()` and `.test()`, `.replace()` does it automatically
	// and doing it manually has a performance penalty.
	return !string.includes('\u{1B}') && !string.includes('\u{9B}') && !string.includes('\u{9D}') && !string.includes('\u{9C}')
		? string
		: string.replace(regex, '');
}
