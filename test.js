import test from 'node:test';
import assert from 'node:assert/strict';
import stripAnsi from './index.js';

test('strip color from string', () => {
	assert.equal(stripAnsi('\u{1B}[0m\u{1B}[4m\u{1B}[42m\u{1B}[31mfoo\u{1B}[39m\u{1B}[49m\u{1B}[24mfoo\u{1B}[0m'), 'foofoo');
});

test('strip color from ls command', () => {
	assert.equal(stripAnsi('\u{1B}[00;38;5;244m\u{1B}[m\u{1B}[00;38;5;33mfoo\u{1B}[0m'), 'foo');
});

test('strip reset;setfg;setbg;italics;strike;underline sequence from string', () => {
	assert.equal(stripAnsi('\u{1B}[0;33;49;3;9;4mbar\u{1B}[0m'), 'bar');
});

test('strip link from terminal link', () => {
	assert.equal(stripAnsi('\u{1B}]8;;https://github.com\u{7}click\u{1B}]8;;\u{7}'), 'click');
});

test('strip OSC sequence with BEL terminator', () => {
	const input = '\u{1B}[2J\u{1B}[m\u{1B}[HABC\r\n\u{1B}]0;C:\\WINDOWS\\system32\\cmd.exe\u{7}\u{1B}[?25h';
	const output = stripAnsi(input);
	assert.equal(output, 'ABC\r\n');
});

test('strip color from string using 8-bit CSI introducer', () => {
	assert.equal(stripAnsi('\u{9B}31mfoo\u{9B}39m'), 'foo');
});

test('strip OSC sequence using 8-bit introducer', () => {
	assert.equal(stripAnsi('\u{9D}0;window title\u{7}foo'), 'foo');
});

test('strip OSC sequence using 8-bit introducer and ST terminator', () => {
	assert.equal(stripAnsi('\u{9D}0;window title\u{9C}foo'), 'foo');
});

test('strip DCS, SOS, PM, and APC sequences using 8-bit introducers', () => {
	assert.equal(stripAnsi('\u{90}payload\u{9C}foo'), 'foo');
	assert.equal(stripAnsi('\u{98}payload\u{9C}foo'), 'foo');
	assert.equal(stripAnsi('\u{9E}payload\u{9C}foo'), 'foo');
	assert.equal(stripAnsi('\u{9F}payload\u{9C}foo'), 'foo');
});

test('return string as-is if no ANSI codes', () => {
	assert.equal(stripAnsi('foo bar'), 'foo bar');
});

test('return empty string as-is', () => {
	assert.equal(stripAnsi(''), '');
});
