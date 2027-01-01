import { execFileSync } from 'node:child_process';
import type { FileDiff } from '../types.js';

// --relative limits the diff to cwd and makes its paths relative to it, as the rules expect.
// The other options override user Git settings that would change the format parseDiff reads.
const DIFF_OPTIONS = ['--relative', '--src-prefix=a/', '--dst-prefix=b/', '--no-ext-diff', '--no-color'];

// Throws when Git fails. Returning an empty diff would look like a clean scan.
function readDiff(args: string[], cwd: string, what: string): string {
    try {
        return execFileSync('git', ['diff', ...DIFF_OPTIONS, ...args], {
            encoding: 'utf-8',
            cwd,
            maxBuffer: Infinity,
            stdio: ['ignore', 'pipe', 'pipe'],
        });
    } catch (err) {
        throw new Error(`Could not read ${what}. Check that this is a Git repository and that the refs exist.`, {
            cause: err,
        });
    }
}

export function getStagedDiff(cwd: string = process.cwd()): string {
    return readDiff(['--staged'], cwd, 'the staged changes');
}

export function getPrDiff(base: string, head: string, cwd: string = process.cwd()): string {
    return readDiff([`${base}...${head}`], cwd, `the changes in ${base}...${head}`);
}

export function parseDiff(raw: string): FileDiff[] {
    const results: FileDiff[] = [];
    const fileBlocks = raw.split(/^diff --git /m).slice(1);

    for (const block of fileBlocks) {
        const lines = block.split('\n');

        let path = '';
        let status: FileDiff['status'] = 'modified';
        const changedLines = new Set<number>();

        for (const line of lines) {
            if (line.startsWith('--- /dev/null')) {
                status = 'added';
            } else if (line.startsWith('+++ /dev/null')) {
                status = 'deleted';
            } else if (line.startsWith('+++ b/')) {
                path = line.slice(6).trim();
            } else if (line.startsWith('rename to ')) {
                status = 'renamed';
                path = line.slice(10).trim();
            }
        }

        if (!path) continue;

        let newLineNum = 0;
        let inHunk = false;

        for (const line of lines) {
            const hunkMatch = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
            if (hunkMatch) {
                newLineNum = parseInt(hunkMatch[1], 10);
                inHunk = true;
                continue;
            }

            if (!inHunk) continue;

            if (line.startsWith('+') && !line.startsWith('+++')) {
                changedLines.add(newLineNum);
                newLineNum++;
            } else if (line.startsWith('-') && !line.startsWith('---')) {
                // removed line — doesn't advance new-file counter
            } else if (!line.startsWith('\\')) {
                newLineNum++;
            }
        }

        results.push({ path, status, changedLines });
    }

    return results;
}

export function diffTouchesRange(fileDiff: FileDiff, startLine: number, endLine: number): boolean {
    for (let i = startLine; i <= endLine; i++) {
        if (fileDiff.changedLines.has(i)) return true;
    }
    return false;
}
