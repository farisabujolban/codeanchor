# Changelog

## [0.3.1](https://github.com/farisabujolban/codeanchor/compare/v0.3.0...v0.3.1) (2027-01-01)

### Bug Fixes

- **ca-docker008:** count every way a Docker build stage can be used ([204bfbe](https://github.com/farisabujolban/codeanchor/commit/204bfbe64e1c5cdb37517bf944e0a4bb9c0b30db))
- **ca-env004:** check credential keys that have a prefix ([8487216](https://github.com/farisabujolban/codeanchor/commit/84872169043bd0dff6ae64b87ddc7a553c074b65))

### Documentation

- Document the 12 rules added in 0.3.0 ([fd39beb](https://github.com/farisabujolban/codeanchor/commit/fd39beb97e59bc607716890e670461067e02f2a6))
- Add companion tool recommendations for Gitleaks and envapt ([1035bac](https://github.com/farisabujolban/codeanchor/commit/1035bacd455315b94956bc11028947ef606bb858))

## [0.3.0](https://github.com/farisabujolban/codeanchor/compare/v0.2.1...v0.3.0) (2027-01-01)

### Bug Fixes

- **ca-url001:** allow localhost in log messages and top-level tests ([af29daa](https://github.com/farisabujolban/codeanchor/commit/af29daacc7aefda5baa9b056460b67ea77a64bc8))
- **cli:** add the missing node shebang ([0bd42fd](https://github.com/farisabujolban/codeanchor/commit/0bd42fd353ffe726c518d4953c5bdc3a8d765ad8))
- **cli:** check the right files when run from a subfolder ([4162890](https://github.com/farisabujolban/codeanchor/commit/416289073bc4d37cbcae6615a57cd4ee954e72c0))
- **cli:** read the version from package.json ([4b3588d](https://github.com/farisabujolban/codeanchor/commit/4b3588d12e2f901a5ce01062dfe5152fef0e1117))
- **cli:** stop when the config or diff can't be read ([7b2cd92](https://github.com/farisabujolban/codeanchor/commit/7b2cd92ef2bac2225333ff700fbde186eda47c15))
- **deps:** resolve high-severity npm audit findings ([29f8928](https://github.com/farisabujolban/codeanchor/commit/29f8928c56bde45d5d0c192ecf85c3069cd51350))
- **deps:** resolve remaining npm audit findings ([144b5a1](https://github.com/farisabujolban/codeanchor/commit/144b5a1f6af87895eb122038bbf21caea9e62cc2))
- **iso-mai004:** skip tool config files and top-level test helpers ([64eaf87](https://github.com/farisabujolban/codeanchor/commit/64eaf87b857dddcef70061efe44b019e478cf2a4))

### Features

- **ca-ci006:** add CA-CI006 rule ([ee71bc3](https://github.com/farisabujolban/codeanchor/commit/ee71bc3901f4a4e087698fb4e12da230ec133ec7))
- **ca-ci007:** add CA-CI007 rule ([efd52b3](https://github.com/farisabujolban/codeanchor/commit/efd52b3edd3e9d603bd14649d94b345c9666e7b2))
- **ca-docker008:** add CA-DOCKER008 rule ([c99aa21](https://github.com/farisabujolban/codeanchor/commit/c99aa2187ef708bbc765d325e3443afac98df208))
- **ca-env004:** add CA-ENV004 rule ([0ee3167](https://github.com/farisabujolban/codeanchor/commit/0ee3167b88dd07eefe575754ee5e358cc63a441c))
- **ca-lock002:** add CA-LOCK002 rule ([e446824](https://github.com/farisabujolban/codeanchor/commit/e4468245e96acea0182211f14e939fc30a967534))
- **ca-migration003:** add CA-MIGRATION003 rule ([8f06d92](https://github.com/farisabujolban/codeanchor/commit/8f06d925c0b845bb7b8ac4d0d016e1d338abd2c1))
- **ca-openapi002:** add CA-OPENAPI002 rule ([5e49ab8](https://github.com/farisabujolban/codeanchor/commit/5e49ab86c13d3244edf2f84c94e2dff5b3fd1e62))
- **ca-pkg005:** add CA-PKG005 rule ([fd468bf](https://github.com/farisabujolban/codeanchor/commit/fd468bfd5574fdfb1a22ab0dac1d3984ea718c2e))
- **ca-pkg006:** add CA-PKG006 rule ([f454e72](https://github.com/farisabujolban/codeanchor/commit/f454e7289d09a7621f558bde013f63523984dec7))
- **ca-supa001:** add CA-SUPA001 rule ([9eb4312](https://github.com/farisabujolban/codeanchor/commit/9eb431279b573ad4b591d7d4778ca1d253d7cd38))
- **ca-tsconfig003:** add CA-TSCONFIG003 rule ([5b39f03](https://github.com/farisabujolban/codeanchor/commit/5b39f03618c9c02b4ae27a6a1a310c2f46b6e816))
- **ca-url001:** add CA-URL001 rule ([c77a588](https://github.com/farisabujolban/codeanchor/commit/c77a5880ba7a4f853edf19a5052133bce71e2f76))

## [0.2.1](https://github.com/farisabujolban/codeanchor/compare/v0.2.0...v0.2.1) (2026-06-10)

### Bug Fixes

- resolve eslint-plugin-codeanchor from npm registry in lockfile ([80430fa](https://github.com/farisabujolban/codeanchor/commit/80430faf408275885d4eaa7444f4844a520ee6eb))

### Features

- **cli:** add ISO-POR001 — hardcoded Windows path separator ([ff744e9](https://github.com/farisabujolban/codeanchor/commit/ff744e9c4217fccccef30ca175ca0927bceae5cb))
