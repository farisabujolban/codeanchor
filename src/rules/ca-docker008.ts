import fs from 'node:fs';
import path from 'node:path';
import type { Finding, Rule, RuleContext } from '../types.js';
import { isExcluded } from '../util/exclude.js';

function findDockerfiles(root: string): string[] {
    const files: string[] = [];
    try {
        for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
            if (entry.isFile() && (entry.name === 'Dockerfile' || entry.name.startsWith('Dockerfile.'))) {
                files.push(path.join(root, entry.name));
            }
        }
        for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
            if (!entry.isDirectory()) continue;
            const sub = path.join(root, entry.name);
            try {
                for (const s of fs.readdirSync(sub, { withFileTypes: true })) {
                    if (s.isFile() && (s.name === 'Dockerfile' || s.name.startsWith('Dockerfile.'))) {
                        files.push(path.join(sub, s.name));
                    }
                }
            } catch {
                /* ignore */
            }
        }
    } catch {
        /* ignore */
    }
    return files;
}

export const caDocker008: Rule = {
    id: 'CA-DOCKER008',
    description:
        'Dockerfile declares a multi-stage build with named intermediate stages that no other stage uses. The build stage runs but its output is silently discarded.',
    defaultSeverity: 'warn',
    applicableModes: ['repo', 'pr'],

    async run(ctx: RuleContext): Promise<Finding[]> {
        const findings: Finding[] = [];

        for (const dockerFile of findDockerfiles(ctx.repoRoot)) {
            const relPath = path.relative(ctx.repoRoot, dockerFile);
            if (isExcluded(relPath, ctx.config.exclude)) continue;

            const lines = fs.readFileSync(dockerFile, 'utf-8').split('\n');

            // Collect all FROM instructions (named stages)
            const fromInstructions: Array<{ name: string | null; line: number }> = [];
            const referencedStages = new Set<string>();

            for (let i = 0; i < lines.length; i++) {
                const fromMatch = lines[i].match(/^\s*FROM\s+(?:--\S+\s+)*(\S+)(?:\s+AS\s+(\S+))?\s*(?:#.*)?$/i);
                if (fromMatch) {
                    // FROM <stage> uses an earlier stage. Otherwise the base is an image.
                    const base = fromMatch[1].toLowerCase();
                    if (fromInstructions.some((stage) => stage.name === base)) referencedStages.add(base);
                    fromInstructions.push({
                        name: fromMatch[2] ? fromMatch[2].toLowerCase() : null,
                        line: i + 1,
                    });
                }
                // Collect from= references (COPY --from=X or RUN --mount=...,from=X)
                const fromRefs = lines[i].matchAll(/(?:--|[,=])from=([^\s,]+)/gi);
                for (const ref of fromRefs) {
                    referencedStages.add(ref[1].toLowerCase());
                }
            }

            // Only relevant if there are multiple FROM instructions
            if (fromInstructions.length <= 1) continue;

            // All stages except the final one are candidates; named only
            const nonFinalStages = fromInstructions.slice(0, -1);
            for (const [index, stage] of nonFinalStages.entries()) {
                if (!stage.name) continue; // unnamed intermediate stage — skip
                // COPY --from also accepts a stage's position, e.g. --from=0
                if (referencedStages.has(stage.name) || referencedStages.has(String(index))) continue;

                findings.push({
                    ruleId: 'CA-DOCKER008',
                    severity: 'warn',
                    file: relPath,
                    line: stage.line,
                    message: `Build stage "${stage.name}" is defined but no other stage uses it. Its output is silently discarded.`,
                    fix: `Use it in a later stage, e.g. COPY --from=${stage.name} <src> <dest>, or remove it.`,
                });
            }
        }

        return findings;
    },
};
