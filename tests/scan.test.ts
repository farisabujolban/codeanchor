import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getPrDiff, getStagedDiff, parseDiff } from '../src/git/diff.js';

let repo: string;

function git(...args: string[]): void {
    execFileSync('git', args, { cwd: repo, stdio: 'pipe' });
}

function write(relPath: string, content: string): void {
    const abs = path.join(repo, relPath);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
}

beforeEach(() => {
    repo = fs.mkdtempSync(path.join(os.tmpdir(), 'ca-scan-'));
    git('init');
    git('config', 'user.email', 'test@test.com');
    git('config', 'user.name', 'Test');
    git('config', 'commit.gpgsign', 'false');
    write('app/package.json', '{"version":"1.0.0"}');
    git('add', '-A');
    git('commit', '-m', 'first');
});

afterEach(() => {
    fs.rmSync(repo, { recursive: true, force: true });
});

describe('reading the diff', () => {
    it('ignores Git settings that change the path prefixes', () => {
        git('config', 'diff.mnemonicPrefix', 'true');
        write('a.ts', 'export const a = 1;\n');
        git('add', '-A');

        expect(parseDiff(getStagedDiff(repo)).map((d) => d.path)).toEqual(['a.ts']);
    });

    it('reads a staged diff larger than 1 MB', () => {
        write('big.txt', `${'x'.repeat(99)}\n`.repeat(15_000));
        git('add', '-A');

        expect(parseDiff(getStagedDiff(repo)).map((d) => d.path)).toEqual(['big.txt']);
    });

    it('throws when Git cannot produce the diff', () => {
        const notARepo = fs.mkdtempSync(path.join(os.tmpdir(), 'ca-no-git-'));

        try {
            expect(() => getStagedDiff(notARepo)).toThrow('Could not read the staged changes');
            expect(() => getPrDiff('no-such-ref', 'HEAD', repo)).toThrow('no-such-ref...HEAD');
        } finally {
            fs.rmSync(notARepo, { recursive: true, force: true });
        }
    });
});
