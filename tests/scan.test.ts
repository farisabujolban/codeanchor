import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getPrDiff, getStagedDiff, parseDiff } from '../src/git/diff.js';
import { getHotFiles } from '../src/git/history.js';
import { caChangelog001 } from '../src/rules/ca-changelog001.js';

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

describe('scanning from a subfolder', () => {
    it('reports staged paths relative to the scanned folder and leaves out other folders', () => {
        write('app/a.ts', 'export const a = 1;\n');
        write('other/b.ts', 'export const b = 1;\n');
        git('add', '-A');

        expect(parseDiff(getStagedDiff(path.join(repo, 'app'))).map((d) => d.path)).toEqual(['a.ts']);
    });

    it('reports PR paths relative to the scanned folder', () => {
        write('app/a.ts', 'export const a = 1;\n');
        git('add', '-A');
        git('commit', '-m', 'second');

        expect(parseDiff(getPrDiff('HEAD~1', 'HEAD', path.join(repo, 'app'))).map((d) => d.path)).toEqual(['a.ts']);
    });

    it('reports history paths relative to the scanned folder', () => {
        expect(getHotFiles(path.join(repo, 'app'), '7d', 1).map((f) => f.path)).toEqual(['package.json']);
    });

    it('compares package.json with its own previous version', async () => {
        write('app/package.json', '{"version":"1.0.0","private":true}');
        git('add', '-A');
        const repoRoot = path.join(repo, 'app');
        const stagedDiffs = parseDiff(getStagedDiff(repoRoot));

        expect(
            await caChangelog001.run({ mode: 'staged', repoRoot, config: { exclude: [], rules: {} }, stagedDiffs }),
        ).toEqual([]);
    });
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
