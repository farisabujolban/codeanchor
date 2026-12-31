import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('cli entry point', () => {
    // Without this line, the installed `codeanchor` command runs as a shell script and fails.
    it('starts with a Node shebang', () => {
        const source = readFileSync(new URL('../src/cli.ts', import.meta.url), 'utf8');

        expect(source.split('\n')[0]).toBe('#!/usr/bin/env node');
    });
});
