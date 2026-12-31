import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { version } from '../src/version.js';

describe('version', () => {
    it('matches package.json', () => {
        const manifest = readFileSync(new URL('../package.json', import.meta.url), 'utf8');

        expect(manifest).toContain(`"version": "${version}"`);
    });

    it('is not hardcoded in the CLI', () => {
        const source = readFileSync(new URL('../src/cli.ts', import.meta.url), 'utf8');

        expect(source).toContain('.version(version)');
    });
});
