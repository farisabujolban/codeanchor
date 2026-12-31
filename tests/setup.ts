// Git sets variables such as GIT_DIR when it runs a hook from a linked worktree. The tests run
// Git in throwaway repos, and those variables would point their commands at the real repo.
for (const name of Object.keys(process.env)) {
    if (name.startsWith('GIT_')) {
        // eslint-disable-next-line codeanchor/env-var-declared -- clears Git's own variables, reads no config
        delete process.env[name];
    }
}
