import { createRequire } from 'node:module';

// Resolves from both src/ and dist/, and npm always ships package.json with the package.
const manifest = createRequire(import.meta.url)('../package.json') as { version: string };

export const version = manifest.version;
