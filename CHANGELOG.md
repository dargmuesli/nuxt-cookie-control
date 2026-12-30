## [10.1.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.1.1...10.1.2) (2026-12-30)

### Bug Fixes

* **component:** load scripts of accepted cookies on every page load ([#359](https://github.com/dargmuesli/nuxt-cookie-control/issues/359)) ([296629a](https://github.com/dargmuesli/nuxt-cookie-control/commit/296629ab2ddb98e73a60f71d0c75dcde61d797d5))

## [10.1.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.1.0...10.1.1) (2026-12-29)

### Bug Fixes

* **deps:** bump node-forge from 1.4.6 to 1.5.0 ([#358](https://github.com/dargmuesli/nuxt-cookie-control/issues/358)) ([c932c5c](https://github.com/dargmuesli/nuxt-cookie-control/commit/c932c5cbf2829fc33807f64a11181d778ad02801))

## [10.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.3...10.1.0) (2026-12-13)

### Features

* **locale:** add am, bn, fil, hi, ms, ne, sw and uz ([#356](https://github.com/dargmuesli/nuxt-cookie-control/issues/356)) ([4a7bdf8](https://github.com/dargmuesli/nuxt-cookie-control/commit/4a7bdf844299cccca4504637c81ac0ab62345222))

## [10.0.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.2...10.0.3) (2026-12-07)

### Bug Fixes

* schedule release ([2ccb801](https://github.com/dargmuesli/nuxt-cookie-control/commit/2ccb801ca3c85381de918fb2ded16145e1e1fd07))

## [10.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.1...10.0.2) (2026-11-25)

### Bug Fixes

* schedule release ([fef3e5a](https://github.com/dargmuesli/nuxt-cookie-control/commit/fef3e5a33117dd00bbbbadf068ba5cae08760824))

## [10.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0...10.0.1) (2026-11-18)

### Bug Fixes

* schedule release ([a54534a](https://github.com/dargmuesli/nuxt-cookie-control/commit/a54534adc22c1fbb879d50e301df264c2d35e26a))

## [10.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.12...10.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* **styles:** use system font stack to avoid build-time font fetching (#345)
* **i18n:** rename decline to accept necessary (#340)
* **deps:** require nuxt 4.6
* **components:** use html dialog for modal
* replace zh-CN locale with zh (#244)

### Features

* allow to configure control button position ([#274](https://github.com/dargmuesli/nuxt-cookie-control/issues/274)) ([94dbb8a](https://github.com/dargmuesli/nuxt-cookie-control/commit/94dbb8afcba5a8bfd02453e3bb22650f5179725d))
* **components:** use html dialog for modal ([fdce9ab](https://github.com/dargmuesli/nuxt-cookie-control/commit/fdce9ab371f449a4384cc84fd32371d52c61e3a3))
* **deps:** require nuxt 4.6 ([707454b](https://github.com/dargmuesli/nuxt-cookie-control/commit/707454bb3d95a8f325fcfc3bc312015672bfd39c))
* **i18n:** allow cookie links translation ([#324](https://github.com/dargmuesli/nuxt-cookie-control/issues/324)) ([740a20b](https://github.com/dargmuesli/nuxt-cookie-control/commit/740a20b5de276f18491a1ce4a0bf9ca100032d65))
* **translation:** added translations for the modal title and the cookie button label ([161834b](https://github.com/dargmuesli/nuxt-cookie-control/commit/161834b65a3ea50b8cc2529f5f06fd9b98601a1c))

### Bug Fixes

* **banner:** style banner ([07d4286](https://github.com/dargmuesli/nuxt-cookie-control/commit/07d4286db9f75f558b0abb24dca219d162fca26e))
* **cookies:** compute expiry on write ([8b04243](https://github.com/dargmuesli/nuxt-cookie-control/commit/8b04243c212bccfcd75fed2441028b2ad403141d))
* **i18n:** correct translations ([#341](https://github.com/dargmuesli/nuxt-cookie-control/issues/341)) ([a7b9442](https://github.com/dargmuesli/nuxt-cookie-control/commit/a7b9442e024021de5e4462c0dcbdfc28244a8326))
* **i18n:** rename decline to accept necessary ([#340](https://github.com/dargmuesli/nuxt-cookie-control/issues/340)) ([f0d8976](https://github.com/dargmuesli/nuxt-cookie-control/commit/f0d89769fe2a27c64c5f95c6702dd7e33a73362d))
* **i18n:** use imperative for accept necessary in oc and ro ([36193b6](https://github.com/dargmuesli/nuxt-cookie-control/commit/36193b6b75e8846649d4ba1298110f5044c6113a))
* implement feedback ([3c3435d](https://github.com/dargmuesli/nuxt-cookie-control/commit/3c3435d5bb6bbdd1304d271544cb1b4fce03e878))
* **modal:** move v-if, useId, add autofocus ([a3b6a25](https://github.com/dargmuesli/nuxt-cookie-control/commit/a3b6a257f31423e3ea07836962c5e758782b6104))
* **modal:** update modal and banner styles ([f9c4f0c](https://github.com/dargmuesli/nuxt-cookie-control/commit/f9c4f0c7e8c79c961c31c74fb8fbb9f47ba63d94))
* **modal:** update modal styles ([413ce5d](https://github.com/dargmuesli/nuxt-cookie-control/commit/413ce5d4d4de297a141a9c8f406a762de280611f))
* **styles:** use system font stack to avoid build-time font fetching ([#345](https://github.com/dargmuesli/nuxt-cookie-control/issues/345)) ([c1a6d2b](https://github.com/dargmuesli/nuxt-cookie-control/commit/c1a6d2b41161fee42403eeb46140713342927a89))

### Performance Improvements

* **types:** skip type template regeneration on file changes ([77c06bc](https://github.com/dargmuesli/nuxt-cookie-control/commit/77c06bc13da6faa581885a6aa588d744a8942ba3))

### Miscellaneous Chores

* replace zh-CN locale with zh ([#244](https://github.com/dargmuesli/nuxt-cookie-control/issues/244)) ([69762ff](https://github.com/dargmuesli/nuxt-cookie-control/commit/69762ff8346ba1d611cbbc23779d87463f9c0848))

## [10.0.0-beta.10](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.9...10.0.0-beta.10) (2026-11-09)

### Bug Fixes

* schedule release ([0f75267](https://github.com/dargmuesli/nuxt-cookie-control/commit/0f7526718a404b3461bf3f02ae53bf2ad6815e55))
* schedule release ([50d6816](https://github.com/dargmuesli/nuxt-cookie-control/commit/50d68162c56ab48ff02d0a68bb449e15b8c1b6e4))
* **ssr:** render consent-independent markup for shared caches ([#344](https://github.com/dargmuesli/nuxt-cookie-control/issues/344)) ([7b00b02](https://github.com/dargmuesli/nuxt-cookie-control/commit/7b00b02d7361dec68e76cdfff6af2917ccdb824f))

## [10.0.0-beta.9](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.8...10.0.0-beta.9) (2026-10-22)

### ⚠ BREAKING CHANGES

* **styles:** use system font stack to avoid build-time font fetching (#345)

### Bug Fixes

* **styles:** use system font stack to avoid build-time font fetching ([#345](https://github.com/dargmuesli/nuxt-cookie-control/issues/345)) ([c1a6d2b](https://github.com/dargmuesli/nuxt-cookie-control/commit/c1a6d2b41161fee42403eeb46140713342927a89))

## [10.0.0-beta.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.7...10.0.0-beta.8) (2026-10-12)

### Bug Fixes

* **i18n:** use imperative for accept necessary in oc and ro ([36193b6](https://github.com/dargmuesli/nuxt-cookie-control/commit/36193b6b75e8846649d4ba1298110f5044c6113a))

## [10.0.0-beta.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.6...10.0.0-beta.7) (2026-10-12)

### ⚠ BREAKING CHANGES

* **i18n:** rename decline to accept necessary (#340)
* **deps:** require nuxt 4.6

### Features

* add `/kit` export with `addCookieControl` helper ([#323](https://github.com/dargmuesli/nuxt-cookie-control/issues/323)) ([c1fa3ac](https://github.com/dargmuesli/nuxt-cookie-control/commit/c1fa3ac556a7c21b31b1ddda5ea136be612c1049))
* **deps:** require nuxt 4.6 ([707454b](https://github.com/dargmuesli/nuxt-cookie-control/commit/707454bb3d95a8f325fcfc3bc312015672bfd39c))
* **locale:** add pt-BR locale ([#335](https://github.com/dargmuesli/nuxt-cookie-control/issues/335)) ([ac44ee1](https://github.com/dargmuesli/nuxt-cookie-control/commit/ac44ee194c14c2fa52b86e2f9ab3725055f78d3e))

### Bug Fixes

* **ci:** release using pnpm ([41f2934](https://github.com/dargmuesli/nuxt-cookie-control/commit/41f29346916ea14c8200391b37cb420a644e6baf))
* **cookies:** compute expiry on write ([8b04243](https://github.com/dargmuesli/nuxt-cookie-control/commit/8b04243c212bccfcd75fed2441028b2ad403141d))
* **deps:** bump pnpm to 11.25.0 (GHSA-vx52-2968-3vc6) ([72d2b88](https://github.com/dargmuesli/nuxt-cookie-control/commit/72d2b88979827eba8da1aa379bac28f27c525a46))
* **i18n:** correct locales ([ac1e20b](https://github.com/dargmuesli/nuxt-cookie-control/commit/ac1e20b787219423b10110e1f7d48d20e1c2924b))
* **i18n:** correct translations ([#341](https://github.com/dargmuesli/nuxt-cookie-control/issues/341)) ([a7b9442](https://github.com/dargmuesli/nuxt-cookie-control/commit/a7b9442e024021de5e4462c0dcbdfc28244a8326))
* **i18n:** rename decline to accept necessary ([#340](https://github.com/dargmuesli/nuxt-cookie-control/issues/340)) ([f0d8976](https://github.com/dargmuesli/nuxt-cookie-control/commit/f0d89769fe2a27c64c5f95c6702dd7e33a73362d))
* **release:** tag npm publishes with the release channel ([#337](https://github.com/dargmuesli/nuxt-cookie-control/issues/337)) ([25b1b5d](https://github.com/dargmuesli/nuxt-cookie-control/commit/25b1b5d6af1996338e25e93e7683b74554289eb3))
* **release:** use pnpm 12 compatible version flag ([#342](https://github.com/dargmuesli/nuxt-cookie-control/issues/342)) ([1680d53](https://github.com/dargmuesli/nuxt-cookie-control/commit/1680d530aebd21e61165c98af3bd6176d3a9c4ab))
* schedule release ([37fc0ed](https://github.com/dargmuesli/nuxt-cookie-control/commit/37fc0ed084a7e18077050b10eb2c275350d04fcf))
* schedule release ([f482cc9](https://github.com/dargmuesli/nuxt-cookie-control/commit/f482cc909487d3ed6908513cdb4c5d81b0a724c3))
* schedule release ([0434556](https://github.com/dargmuesli/nuxt-cookie-control/commit/04345562c786f612187c2ddbb617cf2324ab533a))
* schedule release ([78af9f9](https://github.com/dargmuesli/nuxt-cookie-control/commit/78af9f961d4ed38dab1eb97210446f85032ccd37))
* schedule release ([cb657f5](https://github.com/dargmuesli/nuxt-cookie-control/commit/cb657f514bca840bb21e8139d28108ae6087f109))
* schedule release ([f9971ff](https://github.com/dargmuesli/nuxt-cookie-control/commit/f9971ff9d412898889023e965de719abdfe2782d))
* schedule release ([ff62008](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff6200879e48bd4c6bdd93faca1427771b32508b))
* schedule release ([c9881e6](https://github.com/dargmuesli/nuxt-cookie-control/commit/c9881e68e9154579607fa13ca6b2a64848d95598))
* schedule release ([8a2c41b](https://github.com/dargmuesli/nuxt-cookie-control/commit/8a2c41bb874ebf6fe75e931437ad67df1c828f28))
* schedule release ([4c9e2a1](https://github.com/dargmuesli/nuxt-cookie-control/commit/4c9e2a1939ac0ca9f9dc173e8c0683d0c9cf44bb))
* schedule release ([d51f7b7](https://github.com/dargmuesli/nuxt-cookie-control/commit/d51f7b7860af790d3a0baed8e54aae4799acafaa))
* **schema:** declare module `nuxt/schema` ([c3b1beb](https://github.com/dargmuesli/nuxt-cookie-control/commit/c3b1beb9cf5b8fb2dbe53e9a46301fa312e65f61))
* **types:** correct module augmentation ([7417c05](https://github.com/dargmuesli/nuxt-cookie-control/commit/7417c05be0080c58b84a75a2453b8c1acd947739))

### Performance Improvements

* **types:** skip type template regeneration on file changes ([77c06bc](https://github.com/dargmuesli/nuxt-cookie-control/commit/77c06bc13da6faa581885a6aa588d744a8942ba3))

## [10.0.0-beta.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.5...10.0.0-beta.6) (2026-06-26)

### Features

* **i18n:** allow cookie links translation ([#324](https://github.com/dargmuesli/nuxt-cookie-control/issues/324)) ([740a20b](https://github.com/dargmuesli/nuxt-cookie-control/commit/740a20b5de276f18491a1ce4a0bf9ca100032d65))

## [10.0.0-beta.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.4...10.0.0-beta.5) (2026-05-11)

### Bug Fixes

* schedule release ([33effe7](https://github.com/dargmuesli/nuxt-cookie-control/commit/33effe7c7a3c9f41ff5e6b5de941162e8cc9a997))
* schedule release ([6573787](https://github.com/dargmuesli/nuxt-cookie-control/commit/6573787104e6157787f764da431124906bfdf828))
* schedule release ([8acbcbe](https://github.com/dargmuesli/nuxt-cookie-control/commit/8acbcbee413a1f6b99111b50d4f71ff122e0fad9))
* schedule release ([ff24f11](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff24f1185f693fe7cbcc3a345eba49c9713dff78))
* schedule release ([d7ad031](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7ad0312738f0470d1efaf33388b5f3789827766))
* **types:** deduplicate ([#326](https://github.com/dargmuesli/nuxt-cookie-control/issues/326)) ([62471ef](https://github.com/dargmuesli/nuxt-cookie-control/commit/62471ef36c7889de7b03c456445a396f24be0c60))

## [10.0.0-beta.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.3...10.0.0-beta.4) (2026-03-11)

### Features

* **translation:** added translations for the modal title and the cookie button label ([161834b](https://github.com/dargmuesli/nuxt-cookie-control/commit/161834b65a3ea50b8cc2529f5f06fd9b98601a1c))

### Bug Fixes

* **banner:** style banner ([07d4286](https://github.com/dargmuesli/nuxt-cookie-control/commit/07d4286db9f75f558b0abb24dca219d162fca26e))
* implement feedback ([3c3435d](https://github.com/dargmuesli/nuxt-cookie-control/commit/3c3435d5bb6bbdd1304d271544cb1b4fce03e878))
* **modal:** move v-if, useId, add autofocus ([a3b6a25](https://github.com/dargmuesli/nuxt-cookie-control/commit/a3b6a257f31423e3ea07836962c5e758782b6104))
* **modal:** update modal and banner styles ([f9c4f0c](https://github.com/dargmuesli/nuxt-cookie-control/commit/f9c4f0c7e8c79c961c31c74fb8fbb9f47ba63d94))
* **modal:** update modal styles ([413ce5d](https://github.com/dargmuesli/nuxt-cookie-control/commit/413ce5d4d4de297a141a9c8f406a762de280611f))
* schedule release ([cc801e4](https://github.com/dargmuesli/nuxt-cookie-control/commit/cc801e4aea1556ee3afd84679c3f2e8580fd358d))
* schedule release ([19d89cb](https://github.com/dargmuesli/nuxt-cookie-control/commit/19d89cb2333bdf4f849ee64515b7941bd9bee33e))
* schedule release ([f41168d](https://github.com/dargmuesli/nuxt-cookie-control/commit/f41168d2b59383f2851ef2c0a8f9c58df3544f6d))
* schedule release ([6d4a413](https://github.com/dargmuesli/nuxt-cookie-control/commit/6d4a413ed99e6029e7f8b5c7bea8a87c0f4469f9))
* schedule release ([2129306](https://github.com/dargmuesli/nuxt-cookie-control/commit/2129306f2a235cb7569f493f5ba79dd525157b58))
* schedule release ([7ad41ef](https://github.com/dargmuesli/nuxt-cookie-control/commit/7ad41ef759f0fa2bab109dd1b23925ca934d7b1a))
* schedule release ([8dc7833](https://github.com/dargmuesli/nuxt-cookie-control/commit/8dc78332ec8f4ec5fd2ca1f77cdc91b497e28651))
* schedule release ([28c1120](https://github.com/dargmuesli/nuxt-cookie-control/commit/28c11208c3afebe67c18c56b3afeb900088f3111))
* schedule release ([92dc406](https://github.com/dargmuesli/nuxt-cookie-control/commit/92dc406922435905c2ab7fe725ca9422abb53998))
* schedule release ([7994e3c](https://github.com/dargmuesli/nuxt-cookie-control/commit/7994e3c7b91e93dc8a9fafd9ce7155e1da7e9edc))

## [10.0.0-beta.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.2...10.0.0-beta.3) (2025-11-12)

### ⚠ BREAKING CHANGES

* **components:** use html dialog for modal

### Features

* **components:** use html dialog for modal ([fdce9ab](https://github.com/dargmuesli/nuxt-cookie-control/commit/fdce9ab371f449a4384cc84fd32371d52c61e3a3))

### Bug Fixes

* schedule release ([9117773](https://github.com/dargmuesli/nuxt-cookie-control/commit/91177730386952c244db877f88d928c2fcf7fda4))
* schedule release ([18335ca](https://github.com/dargmuesli/nuxt-cookie-control/commit/18335ca99862f373bbb2dfb6a5fb9169b11bcd9a))
* schedule release ([22a7c0e](https://github.com/dargmuesli/nuxt-cookie-control/commit/22a7c0e994d8c155eaf64fb1a8290a97b962ece6))
* schedule release ([2a0ad3b](https://github.com/dargmuesli/nuxt-cookie-control/commit/2a0ad3ba99413e65133598e9698ff47b7a330cea))
* schedule release ([fb43aef](https://github.com/dargmuesli/nuxt-cookie-control/commit/fb43aef537556931e8b513c1d5af559cc29be0c5))
* schedule release ([079da85](https://github.com/dargmuesli/nuxt-cookie-control/commit/079da85c55266e34178f1013df674e8a6d83a18f))
* schedule release ([9843ceb](https://github.com/dargmuesli/nuxt-cookie-control/commit/9843cebf9fde9e62e0a0444af87f6b711a50dfa5))

## [10.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/10.0.0-beta.1...10.0.0-beta.2) (2025-08-21)

### Features

* allow to configure control button position ([#274](https://github.com/dargmuesli/nuxt-cookie-control/issues/274)) ([94dbb8a](https://github.com/dargmuesli/nuxt-cookie-control/commit/94dbb8afcba5a8bfd02453e3bb22650f5179725d))

## [10.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.1...10.0.0-beta.1) (2025-08-20)

### ⚠ BREAKING CHANGES

* replace zh-CN locale with zh (#244)

### Miscellaneous Chores

* replace zh-CN locale with zh ([#244](https://github.com/dargmuesli/nuxt-cookie-control/issues/244)) ([69762ff](https://github.com/dargmuesli/nuxt-cookie-control/commit/69762ff8346ba1d611cbbc23779d87463f9c0848))
## [9.3.12](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.11...9.3.12) (2026-11-04)

### Bug Fixes

* schedule release ([0f75267](https://github.com/dargmuesli/nuxt-cookie-control/commit/0f7526718a404b3461bf3f02ae53bf2ad6815e55))

## [9.3.11](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.10...9.3.11) (2026-10-22)

### Bug Fixes

* **ssr:** render consent-independent markup for shared caches ([#344](https://github.com/dargmuesli/nuxt-cookie-control/issues/344)) ([7b00b02](https://github.com/dargmuesli/nuxt-cookie-control/commit/7b00b02d7361dec68e76cdfff6af2917ccdb824f))

## [9.3.10](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.9...9.3.10) (2026-10-21)

### Bug Fixes

* schedule release ([50d6816](https://github.com/dargmuesli/nuxt-cookie-control/commit/50d68162c56ab48ff02d0a68bb449e15b8c1b6e4))

## [9.3.9](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.8...9.3.9) (2026-10-12)

### Bug Fixes

* **release:** use pnpm 12 compatible version flag ([#342](https://github.com/dargmuesli/nuxt-cookie-control/issues/342)) ([1680d53](https://github.com/dargmuesli/nuxt-cookie-control/commit/1680d530aebd21e61165c98af3bd6176d3a9c4ab))
* schedule release ([37fc0ed](https://github.com/dargmuesli/nuxt-cookie-control/commit/37fc0ed084a7e18077050b10eb2c275350d04fcf))

## [9.3.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.7...9.3.8) (2026-09-30)

### Bug Fixes

* schedule release ([f482cc9](https://github.com/dargmuesli/nuxt-cookie-control/commit/f482cc909487d3ed6908513cdb4c5d81b0a724c3))

## [9.3.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.6...9.3.7) (2026-09-16)

### Bug Fixes

* schedule release ([0434556](https://github.com/dargmuesli/nuxt-cookie-control/commit/04345562c786f612187c2ddbb617cf2324ab533a))

## [9.3.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.5...9.3.6) (2026-09-09)

### Bug Fixes

* schedule release ([78af9f9](https://github.com/dargmuesli/nuxt-cookie-control/commit/78af9f961d4ed38dab1eb97210446f85032ccd37))

## [9.3.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.4...9.3.5) (2026-09-01)

### Bug Fixes

* **deps:** bump pnpm to 11.25.0 (GHSA-vx52-2968-3vc6) ([72d2b88](https://github.com/dargmuesli/nuxt-cookie-control/commit/72d2b88979827eba8da1aa379bac28f27c525a46))

## [9.3.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.3...9.3.4) (2026-08-23)

### Bug Fixes

* **release:** tag npm publishes with the release channel ([#337](https://github.com/dargmuesli/nuxt-cookie-control/issues/337)) ([25b1b5d](https://github.com/dargmuesli/nuxt-cookie-control/commit/25b1b5d6af1996338e25e93e7683b74554289eb3))

## [9.3.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.2...9.3.3) (2026-08-20)

### Bug Fixes

* schedule release ([cb657f5](https://github.com/dargmuesli/nuxt-cookie-control/commit/cb657f514bca840bb21e8139d28108ae6087f109))

## [9.3.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.1...9.3.2) (2026-08-05)

## [9.3.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.3.0...9.3.1) (2026-07-27)

## [9.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.2.1...9.3.0) (2026-07-20)

## [9.2.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.2.0...9.2.1) (2026-07-08)

## [9.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.31...9.2.0) (2026-06-30)

## [9.1.31](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.30...9.1.31) (2026-06-30)

## [9.1.30](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.29...9.1.30) (2026-06-17)

### Bug Fixes

* schedule release ([c9881e6](https://github.com/dargmuesli/nuxt-cookie-control/commit/c9881e68e9154579607fa13ca6b2a64848d95598))

## [9.1.29](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.28...9.1.29) (2026-06-10)

### Bug Fixes

* schedule release ([8a2c41b](https://github.com/dargmuesli/nuxt-cookie-control/commit/8a2c41bb874ebf6fe75e931437ad67df1c828f28))

## [9.1.28](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.27...9.1.28) (2026-06-02)

### Bug Fixes

* **types:** correct module augmentation ([7417c05](https://github.com/dargmuesli/nuxt-cookie-control/commit/7417c05be0080c58b84a75a2453b8c1acd947739))

## [9.1.27](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.26...9.1.27) (2026-05-28)

### Bug Fixes

* **ci:** release using pnpm ([41f2934](https://github.com/dargmuesli/nuxt-cookie-control/commit/41f29346916ea14c8200391b37cb420a644e6baf))

## [9.1.26](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.25...9.1.26) (2026-05-27)

### Bug Fixes

* schedule release ([4c9e2a1](https://github.com/dargmuesli/nuxt-cookie-control/commit/4c9e2a1939ac0ca9f9dc173e8c0683d0c9cf44bb))

## [9.1.25](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.24...9.1.25) (2026-05-20)

### Bug Fixes

* schedule release ([d51f7b7](https://github.com/dargmuesli/nuxt-cookie-control/commit/d51f7b7860af790d3a0baed8e54aae4799acafaa))

## [9.1.24](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.23...9.1.24) (2026-05-10)

### Bug Fixes

* schedule release ([33effe7](https://github.com/dargmuesli/nuxt-cookie-control/commit/33effe7c7a3c9f41ff5e6b5de941162e8cc9a997))

## [9.1.23](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.22...9.1.23) (2026-05-09)

### Bug Fixes

* **types:** deduplicate ([#326](https://github.com/dargmuesli/nuxt-cookie-control/issues/326)) ([62471ef](https://github.com/dargmuesli/nuxt-cookie-control/commit/62471ef36c7889de7b03c456445a396f24be0c60))

## [9.1.22](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.21...9.1.22) (2026-04-29)

### Bug Fixes

* schedule release ([6573787](https://github.com/dargmuesli/nuxt-cookie-control/commit/6573787104e6157787f764da431124906bfdf828))

## [9.1.21](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.20...9.1.21) (2026-04-15)

### Bug Fixes

* schedule release ([8acbcbe](https://github.com/dargmuesli/nuxt-cookie-control/commit/8acbcbee413a1f6b99111b50d4f71ff122e0fad9))

## [9.1.20](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.19...9.1.20) (2026-04-01)

### Bug Fixes

* schedule release ([ff24f11](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff24f1185f693fe7cbcc3a345eba49c9713dff78))

## [9.1.19](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.18...9.1.19) (2026-03-25)

### Bug Fixes

* schedule release ([d7ad031](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7ad0312738f0470d1efaf33388b5f3789827766))

## [9.1.18](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.17...9.1.18) (2026-03-11)

### Bug Fixes

* schedule release ([cc801e4](https://github.com/dargmuesli/nuxt-cookie-control/commit/cc801e4aea1556ee3afd84679c3f2e8580fd358d))

## [9.1.17](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.16...9.1.17) (2026-02-25)

### Bug Fixes

* schedule release ([19d89cb](https://github.com/dargmuesli/nuxt-cookie-control/commit/19d89cb2333bdf4f849ee64515b7941bd9bee33e))

## [9.1.16](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.15...9.1.16) (2026-02-11)

### Bug Fixes

* schedule release ([f41168d](https://github.com/dargmuesli/nuxt-cookie-control/commit/f41168d2b59383f2851ef2c0a8f9c58df3544f6d))

## [9.1.15](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.14...9.1.15) (2026-02-04)

### Bug Fixes

* schedule release ([6d4a413](https://github.com/dargmuesli/nuxt-cookie-control/commit/6d4a413ed99e6029e7f8b5c7bea8a87c0f4469f9))

## [9.1.14](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.13...9.1.14) (2026-01-28)

### Bug Fixes

* schedule release ([2129306](https://github.com/dargmuesli/nuxt-cookie-control/commit/2129306f2a235cb7569f493f5ba79dd525157b58))

## [9.1.13](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.12...9.1.13) (2026-01-14)

### Bug Fixes

* schedule release ([7ad41ef](https://github.com/dargmuesli/nuxt-cookie-control/commit/7ad41ef759f0fa2bab109dd1b23925ca934d7b1a))

## [9.1.12](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.11...9.1.12) (2026-01-07)

### Bug Fixes

* schedule release ([8dc7833](https://github.com/dargmuesli/nuxt-cookie-control/commit/8dc78332ec8f4ec5fd2ca1f77cdc91b497e28651))

## [9.1.11](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.10...9.1.11) (2025-12-24)

### Bug Fixes

* schedule release ([28c1120](https://github.com/dargmuesli/nuxt-cookie-control/commit/28c11208c3afebe67c18c56b3afeb900088f3111))

## [9.1.10](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.9...9.1.10) (2025-12-10)

### Bug Fixes

* schedule release ([92dc406](https://github.com/dargmuesli/nuxt-cookie-control/commit/92dc406922435905c2ab7fe725ca9422abb53998))

## [9.1.9](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.8...9.1.9) (2025-11-26)

### Bug Fixes

* schedule release ([7994e3c](https://github.com/dargmuesli/nuxt-cookie-control/commit/7994e3c7b91e93dc8a9fafd9ce7155e1da7e9edc))

## [9.1.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.7...9.1.8) (2025-11-12)

### Bug Fixes

* schedule release ([9117773](https://github.com/dargmuesli/nuxt-cookie-control/commit/91177730386952c244db877f88d928c2fcf7fda4))

## [9.1.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.6...9.1.7) (2025-10-29)

### Bug Fixes

* schedule release ([18335ca](https://github.com/dargmuesli/nuxt-cookie-control/commit/18335ca99862f373bbb2dfb6a5fb9169b11bcd9a))

## [9.1.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.5...9.1.6) (2025-10-15)

### Bug Fixes

* schedule release ([22a7c0e](https://github.com/dargmuesli/nuxt-cookie-control/commit/22a7c0e994d8c155eaf64fb1a8290a97b962ece6))

## [9.1.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.4...9.1.5) (2025-10-01)

### Bug Fixes

* schedule release ([2a0ad3b](https://github.com/dargmuesli/nuxt-cookie-control/commit/2a0ad3ba99413e65133598e9698ff47b7a330cea))

## [9.1.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.3...9.1.4) (2025-09-17)

### Bug Fixes

* schedule release ([fb43aef](https://github.com/dargmuesli/nuxt-cookie-control/commit/fb43aef537556931e8b513c1d5af559cc29be0c5))

## [9.1.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.2...9.1.3) (2025-09-04)

### Bug Fixes

* schedule release ([079da85](https://github.com/dargmuesli/nuxt-cookie-control/commit/079da85c55266e34178f1013df674e8a6d83a18f))

## [9.1.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.1...9.1.2) (2025-09-03)

### Bug Fixes

* schedule release ([9843ceb](https://github.com/dargmuesli/nuxt-cookie-control/commit/9843cebf9fde9e62e0a0444af87f6b711a50dfa5))

## [9.1.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.1.0...9.1.1) (2025-08-13)

### Bug Fixes

* schedule release ([035e317](https://github.com/dargmuesli/nuxt-cookie-control/commit/035e317a17575368b7f27e3621c1db4cfbd92929))

## [9.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.10...9.1.0) (2025-08-02)

### Features

* add option to make "modal → decline all" decline only optional cookies ([#277](https://github.com/dargmuesli/nuxt-cookie-control/issues/277)) ([80539df](https://github.com/dargmuesli/nuxt-cookie-control/commit/80539dfaa084745caacc1a1f0ae6bc4115d31fb9))

## [9.0.10](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.9...9.0.10) (2025-08-02)

### Bug Fixes

* call `acceptAll()` instead of `acceptNecessary()` when clicking "Accept All" ([016a085](https://github.com/dargmuesli/nuxt-cookie-control/commit/016a085f160993bd0cccd29faf5dd77089ba4b9e))

## [9.0.9](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.8...9.0.9) (2025-07-30)

### Bug Fixes

* schedule release ([f6f29c9](https://github.com/dargmuesli/nuxt-cookie-control/commit/f6f29c932e0c495fad2069194c879852da19a80a))

## [9.0.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.7...9.0.8) (2025-07-16)

### Bug Fixes

* schedule release ([b8cd2cc](https://github.com/dargmuesli/nuxt-cookie-control/commit/b8cd2cce36db66f91702b6036a535ec789c03114))

## [9.0.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.6...9.0.7) (2025-07-07)

### Bug Fixes

* schedule release ([3077fe1](https://github.com/dargmuesli/nuxt-cookie-control/commit/3077fe14e703a9b4e658631606a385a7288d774e))

## [9.0.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.5...9.0.6) (2025-06-18)

### Bug Fixes

* schedule release ([1fb6688](https://github.com/dargmuesli/nuxt-cookie-control/commit/1fb668867b0f3d639cd8509d246861a646cf8c0c))

## [9.0.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.4...9.0.5) (2025-06-04)

### Bug Fixes

* schedule release ([23730e1](https://github.com/dargmuesli/nuxt-cookie-control/commit/23730e153efbcf5831374dc0c5efc41378409ea5))

## [9.0.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.3...9.0.4) (2025-05-21)

### Bug Fixes

* schedule release ([80b8141](https://github.com/dargmuesli/nuxt-cookie-control/commit/80b8141278613f34be61dfc26c357cfd223ccdb6))

## [9.0.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.2...9.0.3) (2025-05-07)

### Bug Fixes

* schedule release ([714c750](https://github.com/dargmuesli/nuxt-cookie-control/commit/714c75013160f02fc7f6cdf72abb3c662cf5a682))

## [9.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.1...9.0.2) (2025-04-23)

### Bug Fixes

* schedule release ([5a9ef15](https://github.com/dargmuesli/nuxt-cookie-control/commit/5a9ef15a020ce7ef96f1fba5cdbe3b12881a0e44))

## [9.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.0...9.0.1) (2025-04-10)

### Bug Fixes

* **runtime:** generate missing component imports ([9af13b2](https://github.com/dargmuesli/nuxt-cookie-control/commit/9af13b282ec6a1565729f07c2fac3a17b45d1266))

## [9.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.6.1...9.0.0) (2025-04-07)

### ⚠ BREAKING CHANGES

* **module:** upgrade builder to v1

### Features

* **module:** upgrade builder to v1 ([9bd2945](https://github.com/dargmuesli/nuxt-cookie-control/commit/9bd294513886d3050792742f7b31aedeabea8582))

## [9.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/9.0.0-beta.1...9.0.0-beta.2) (2025-01-14)

### Bug Fixes

* schedule release ([426fbbe](https://github.com/dargmuesli/nuxt-cookie-control/commit/426fbbe52d599023344304c6f91aba549cf69d4e))
* schedule release ([9de1f35](https://github.com/dargmuesli/nuxt-cookie-control/commit/9de1f35c84eacced2c256954cb7871f7874af22b))

## [9.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.18...9.0.0-beta.1) (2024-12-10)

### ⚠ BREAKING CHANGES

* replace zh-CN locale with zh (#244)

### Miscellaneous Chores

* replace zh-CN locale with zh ([#244](https://github.com/dargmuesli/nuxt-cookie-control/issues/244)) ([69762ff](https://github.com/dargmuesli/nuxt-cookie-control/commit/69762ff8346ba1d611cbbc23779d87463f9c0848))

## [8.6.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.6.0...8.6.1) (2025-03-29)

### Bug Fixes

* remove unnecessary export ([#147](https://github.com/dargmuesli/nuxt-cookie-control/issues/147)) ([fc5885a](https://github.com/dargmuesli/nuxt-cookie-control/commit/fc5885aee2cf18f1bc4f17dc15db7d01b7ed9abf))

## [8.6.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.5...8.6.0) (2025-03-29)

### Features

* **slot:** add for control button icon ([#265](https://github.com/dargmuesli/nuxt-cookie-control/issues/265)) ([eb14a66](https://github.com/dargmuesli/nuxt-cookie-control/commit/eb14a663a85372979e6d22468cb2ea0121e00f0b))

## [8.5.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.4...8.5.5) (2025-03-26)

### Bug Fixes

* schedule release ([eda6a54](https://github.com/dargmuesli/nuxt-cookie-control/commit/eda6a541fce9a6ef4cc7bec626b63a7f991ac80c))

## [8.5.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.3...8.5.4) (2025-03-12)

### Bug Fixes

* schedule release ([816f741](https://github.com/dargmuesli/nuxt-cookie-control/commit/816f7411cff2c0fbb29782d668509d32695adcd2))

## [8.5.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.2...8.5.3) (2025-02-26)

### Bug Fixes

* schedule release ([8781f31](https://github.com/dargmuesli/nuxt-cookie-control/commit/8781f313e0f83b810e6980a94f65f5bbeb25dc0d))

## [8.5.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.1...8.5.2) (2025-02-12)

### Bug Fixes

* schedule release ([443fa9a](https://github.com/dargmuesli/nuxt-cookie-control/commit/443fa9a60c109e5408a23fdedfb4cdfd36c73091))

## [8.5.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.5.0...8.5.1) (2025-01-30)

### Bug Fixes

* schedule release ([bf7461f](https://github.com/dargmuesli/nuxt-cookie-control/commit/bf7461f80fb9e361cd70cc66faac952f035a0f71))

## [8.5.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.21...8.5.0) (2025-01-15)

### Features

* **iframe:** add slot ([#252](https://github.com/dargmuesli/nuxt-cookie-control/issues/252)) ([37c6b97](https://github.com/dargmuesli/nuxt-cookie-control/commit/37c6b972d9053f8cd88f36c83ead9f3b90b97006))

## [8.4.21](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.20...8.4.21) (2025-01-14)

### Bug Fixes

* **build:** use client only when prerendered ([#251](https://github.com/dargmuesli/nuxt-cookie-control/issues/251)) ([a20bbd0](https://github.com/dargmuesli/nuxt-cookie-control/commit/a20bbd0ed261f6242d99be78431687c733ab1842)), closes [#239](https://github.com/dargmuesli/nuxt-cookie-control/issues/239)

## [8.4.20](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.19...8.4.20) (2025-01-01)

### Bug Fixes

* schedule release ([426fbbe](https://github.com/dargmuesli/nuxt-cookie-control/commit/426fbbe52d599023344304c6f91aba549cf69d4e))

## [8.4.19](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.18...8.4.19) (2024-12-18)

### Bug Fixes

* schedule release ([9de1f35](https://github.com/dargmuesli/nuxt-cookie-control/commit/9de1f35c84eacced2c256954cb7871f7874af22b))

## [8.4.18](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.17...8.4.18) (2024-12-04)

### Bug Fixes

* schedule release ([099bd06](https://github.com/dargmuesli/nuxt-cookie-control/commit/099bd066cae9a333e8587a075315fa807d005189))

## [8.4.17](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.16...8.4.17) (2024-11-20)

### Bug Fixes

* schedule release ([6a4b1b9](https://github.com/dargmuesli/nuxt-cookie-control/commit/6a4b1b982e51830fd5a6c8c7f397c94fca56988a))

## [8.4.16](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.15...8.4.16) (2024-11-06)

### Bug Fixes

* schedule release ([d81e5be](https://github.com/dargmuesli/nuxt-cookie-control/commit/d81e5be38fc61a58435a8bed580f74b6c6b2ae93))

## [8.4.15](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.14...8.4.15) (2024-10-23)

### Bug Fixes

* schedule release ([934a305](https://github.com/dargmuesli/nuxt-cookie-control/commit/934a3050dbd6b609ea6eeef954dae891d759906e))

## [8.4.14](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.13...8.4.14) (2024-10-09)

### Bug Fixes

* schedule release ([996435d](https://github.com/dargmuesli/nuxt-cookie-control/commit/996435d14d33001c3fdcc3013428b16d2ae61442))

## [8.4.13](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.12...8.4.13) (2024-09-25)

### Bug Fixes

* schedule release ([1fb1af3](https://github.com/dargmuesli/nuxt-cookie-control/commit/1fb1af3e53b0adbdfba9d7c4a16655f17ca75799))

## [8.4.12](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.11...8.4.12) (2024-09-15)

### Bug Fixes

* **components:** set button types ([#232](https://github.com/dargmuesli/nuxt-cookie-control/issues/232)) ([3055d42](https://github.com/dargmuesli/nuxt-cookie-control/commit/3055d42fd61b603febaf4ea59a3524834e28f633))

## [8.4.11](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.10...8.4.11) (2024-09-13)

### Bug Fixes

* **types:** handle non-null assertion ([#222](https://github.com/dargmuesli/nuxt-cookie-control/issues/222)) ([2b59576](https://github.com/dargmuesli/nuxt-cookie-control/commit/2b59576e131c9434783e250f978fff511f0f918a))

## [8.4.10](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.9...8.4.10) (2024-09-04)

### Bug Fixes

* schedule release ([6540840](https://github.com/dargmuesli/nuxt-cookie-control/commit/654084095b4f4e60d685754fbf944116c10eee75))

## [8.4.9](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.8...8.4.9) (2024-08-23)

### Bug Fixes

* **component:** add missing button type ([9eef5ae](https://github.com/dargmuesli/nuxt-cookie-control/commit/9eef5ae1fb1ca5b4596a72288f9fdcedb5a82cbe))

## [8.4.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.7...8.4.8) (2024-08-15)

### Performance Improvements

* **components:** remove client-only restriction ([#226](https://github.com/dargmuesli/nuxt-cookie-control/issues/226)) ([fd3010f](https://github.com/dargmuesli/nuxt-cookie-control/commit/fd3010f3445443bacca3939f27b5178ae35abc6b))

## [8.4.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.6...8.4.7) (2024-08-07)

### Bug Fixes

* schedule release ([70c758f](https://github.com/dargmuesli/nuxt-cookie-control/commit/70c758f109661d3aa80fec22d50ec5af2638f356))

## [8.4.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.5...8.4.6) (2024-07-24)

### Bug Fixes

* schedule release ([6f79ba9](https://github.com/dargmuesli/nuxt-cookie-control/commit/6f79ba9266d8c1a1cd5c265ab68b5e1e02bad3ba))

## [8.4.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.4...8.4.5) (2024-07-10)

### Bug Fixes

* schedule release ([775e561](https://github.com/dargmuesli/nuxt-cookie-control/commit/775e561505cc47114e03fb8becf0f86917616fb5))

## [8.4.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.3...8.4.4) (2024-07-01)

### Bug Fixes

* schedule release ([5d6697b](https://github.com/dargmuesli/nuxt-cookie-control/commit/5d6697bad3e291ca7c5a1a4eb81fd1a556e00670))

## [8.4.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.2...8.4.3) (2024-06-26)

### Bug Fixes

* schedule release ([fc7eb5d](https://github.com/dargmuesli/nuxt-cookie-control/commit/fc7eb5dcf64e7a9bae892b220b4b631598384169))

## [8.4.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.1...8.4.2) (2024-06-12)

### Bug Fixes

* schedule release ([3733f33](https://github.com/dargmuesli/nuxt-cookie-control/commit/3733f33084813df174419c71674f2ad13ba1f140))

## [8.4.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.4.0...8.4.1) (2024-06-03)

### Bug Fixes

* **package:** readd require export ([b818cb6](https://github.com/dargmuesli/nuxt-cookie-control/commit/b818cb6a991d0b052215e86ba8133211c195f2c2))

## [8.4.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.3.4...8.4.0) (2024-06-03)

### Features

* added slovenian language ([#214](https://github.com/dargmuesli/nuxt-cookie-control/issues/214)) ([c6a8757](https://github.com/dargmuesli/nuxt-cookie-control/commit/c6a8757afeb52dca9cc312fbfa1765a6c0ab47cf))

### Bug Fixes

* **package:** correct exports ([e2211f8](https://github.com/dargmuesli/nuxt-cookie-control/commit/e2211f86ac2181fa190f480ad3f8f9f5b910a07f))

## [8.3.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.3.3...8.3.4) (2024-05-29)


### Bug Fixes

* schedule release ([1c22358](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c22358a8bf5270f495ea766108ef0f70e90e6a6))

## [8.3.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.3.2...8.3.3) (2024-05-22)


### Bug Fixes

* schedule release ([7029c52](https://github.com/dargmuesli/nuxt-cookie-control/commit/7029c527866537de5dca5cfa40832329b2496e7a))

## [8.3.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.3.1...8.3.2) (2024-05-12)


### Bug Fixes

* **deps:** add defu as normal dependency ([ec6c6d8](https://github.com/dargmuesli/nuxt-cookie-control/commit/ec6c6d8c38cabfc13e2cbec46018e5742ae54ef4))

## [8.3.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.3.0...8.3.1) (2024-05-12)


### Bug Fixes

* **deps:** add defu ([d7680cf](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7680cf705b6fe5c8ab15f3bf35d3a7c8d281fa7))

## [8.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.2.3...8.3.0) (2024-05-12)


### Features

* **configuration:** use runtime configuration ([#213](https://github.com/dargmuesli/nuxt-cookie-control/issues/213)) ([529769c](https://github.com/dargmuesli/nuxt-cookie-control/commit/529769cfcef89f26f4068f846aa075e20c2efea3))

## [8.2.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.2.2...8.2.3) (2024-05-07)


### Bug Fixes

* **plugin:** correct import ([d7dd4f8](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7dd4f84b48c0f2fca4339431c8f06b662ba02d9))

## [8.2.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.2.1...8.2.2) (2024-05-07)


### Bug Fixes

* **runtime:** readd defaults ([7b205d6](https://github.com/dargmuesli/nuxt-cookie-control/commit/7b205d6065f4d4842b4cde7800cc5b558be2bd98))

## [8.2.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.2.0...8.2.1) (2024-05-07)


### Bug Fixes

* **configuration:** adapt to runtime ([#211](https://github.com/dargmuesli/nuxt-cookie-control/issues/211)) ([0870c50](https://github.com/dargmuesli/nuxt-cookie-control/commit/0870c506794e3941bbf23898fb72e9df3a4b0efb))

## [8.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.1.4...8.2.0) (2024-05-07)


### Features

* **types:** types generator and CookieID string literal ([#210](https://github.com/dargmuesli/nuxt-cookie-control/issues/210)) ([22796c3](https://github.com/dargmuesli/nuxt-cookie-control/commit/22796c3d8b9c60c51ab9424ee56a7995e6c57ea3))

## [8.1.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.1.3...8.1.4) (2024-05-01)


### Bug Fixes

* schedule release ([0352f39](https://github.com/dargmuesli/nuxt-cookie-control/commit/0352f396d054ff31f8f718b0eef72bb02fd75062))

## [8.1.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.1.2...8.1.3) (2024-04-24)


### Bug Fixes

* schedule release ([f939dea](https://github.com/dargmuesli/nuxt-cookie-control/commit/f939dea952bd8678b37158d36cf3933e18454385))

## [8.1.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.1.1...8.1.2) (2024-04-10)


### Bug Fixes

* **locale:** change language to use "kuki" instead of "cookie" for localization ([#205](https://github.com/dargmuesli/nuxt-cookie-control/issues/205)) ([5e0779b](https://github.com/dargmuesli/nuxt-cookie-control/commit/5e0779b448f5549d61a230eef72003559c1a0e5a))

## [8.1.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.1.0...8.1.1) (2024-04-10)


### Bug Fixes

* schedule release ([d2bba8d](https://github.com/dargmuesli/nuxt-cookie-control/commit/d2bba8d16f38064fac15a927e000bfa8cbfaef76))

## [8.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.0.0...8.1.0) (2024-03-28)


### Features

* add support khmer language ([c8a9341](https://github.com/dargmuesli/nuxt-cookie-control/commit/c8a934194ed28655dbb1eb7083bef35f2d84d562))

## [8.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.5.1...8.0.0) (2024-03-26)


### ⚠ BREAKING CHANGES

* **links:** differentiate external from internal links
* **cookie-options:** set secure for production
* **cookie-options:** set same site strict by default
* use `~` as cookie id separator
* **module:** require cookie id

### Features

* **cookie-options:** set same site strict by default ([8bb24c9](https://github.com/dargmuesli/nuxt-cookie-control/commit/8bb24c907679ca4aa2a674044ce77098c6e9f760))
* **cookie-options:** set secure for production ([469701e](https://github.com/dargmuesli/nuxt-cookie-control/commit/469701e2ac4af23cc11d12eb19db900913ada95a))
* **cookie:** fix to use NuxtLink external attribute ([81c780f](https://github.com/dargmuesli/nuxt-cookie-control/commit/81c780ff0bd537ef0f683bfe11e08e6375e2cda2))
* **links:** differentiate external from internal links ([2de045c](https://github.com/dargmuesli/nuxt-cookie-control/commit/2de045cf646b3e776087b6600bd428797395cb79))
* **module:** require cookie id ([1c415bc](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c415bc2a6fff71530b6e125d29dbdf7cbac0f60))
* use `~` as cookie id separator ([5e6bafd](https://github.com/dargmuesli/nuxt-cookie-control/commit/5e6bafd05d2b1fe332db3cf9b04241b440f96614))


### Bug Fixes

* **expiry:** remove cookies for which permissions are revoked ([72fce9a](https://github.com/dargmuesli/nuxt-cookie-control/commit/72fce9a32fdfa0ea5645808e91327012a6fd1f26))

## [8.0.0-beta.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.0.0-beta.3...8.0.0-beta.4) (2024-03-26)


### ⚠ BREAKING CHANGES

* **links:** differentiate external from internal links

### Features

* add initial recommended state management ([2a90fa9](https://github.com/dargmuesli/nuxt-cookie-control/commit/2a90fa9ab4adabc239eafbd3a8ba18a97b9f57ab))
* **cookie:** fix to use NuxtLink external attribute ([81c780f](https://github.com/dargmuesli/nuxt-cookie-control/commit/81c780ff0bd537ef0f683bfe11e08e6375e2cda2))
* **cookie:** rename `initialRecommendedState` to `isPreselected` ([cb49528](https://github.com/dargmuesli/nuxt-cookie-control/commit/cb49528162d0ba4361d287c3f004cc18573d6db3))
* **links:** differentiate external from internal links ([2de045c](https://github.com/dargmuesli/nuxt-cookie-control/commit/2de045cf646b3e776087b6600bd428797395cb79))


### Bug Fixes

* implement feedback ([e3e54e8](https://github.com/dargmuesli/nuxt-cookie-control/commit/e3e54e8900371129416a06b8eaefc0564ec2cd52))
* **plugin:** correct cookie value usage ([6372499](https://github.com/dargmuesli/nuxt-cookie-control/commit/6372499713b7b3470e55bfff0617400047ae5cf4))

## [8.0.0-beta.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.0.0-beta.2...8.0.0-beta.3) (2024-03-20)


### ⚠ BREAKING CHANGES

* **cookie-options:** set secure for production
* **cookie-options:** set same site strict by default

### Features

* **cookie-options:** set same site strict by default ([8bb24c9](https://github.com/dargmuesli/nuxt-cookie-control/commit/8bb24c907679ca4aa2a674044ce77098c6e9f760))
* **cookie-options:** set secure for production ([469701e](https://github.com/dargmuesli/nuxt-cookie-control/commit/469701e2ac4af23cc11d12eb19db900913ada95a))

## [8.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/8.0.0-beta.1...8.0.0-beta.2) (2024-03-20)


### ⚠ BREAKING CHANGES

* use `~` as cookie id separator

### Features

* add BE locale ([38d3bd7](https://github.com/dargmuesli/nuxt-cookie-control/commit/38d3bd767dbdd2d2c8409638fb5d7b3df6b6b088))
* **locale:** add zhCN Mainland China translation ([bc1c9ad](https://github.com/dargmuesli/nuxt-cookie-control/commit/bc1c9adf0a8b6302d76efbebf02ae2cdf3ca1c21))
* use `~` as cookie id separator ([5e6bafd](https://github.com/dargmuesli/nuxt-cookie-control/commit/5e6bafd05d2b1fe332db3cf9b04241b440f96614))


### Bug Fixes

* **expiry:** remove cookies for which permissions are revoked ([72fce9a](https://github.com/dargmuesli/nuxt-cookie-control/commit/72fce9a32fdfa0ea5645808e91327012a6fd1f26))
* formatting ([bd3330e](https://github.com/dargmuesli/nuxt-cookie-control/commit/bd3330ed320dfccb4f0c936e9cd72e33adb2769d))
* **locale:** using "zh-CN" instead of "zhCN" ([a450413](https://github.com/dargmuesli/nuxt-cookie-control/commit/a4504130aba92850c86a6b3864d8e8cb68f14edd))
* **nuxt:** remove config file ([6f99bea](https://github.com/dargmuesli/nuxt-cookie-control/commit/6f99beaec723548a468db94fac12e0cde7902edf))
* schedule release ([ff94915](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff949157a60c8c501f89847a8da69b33b40b930f))
* schedule release ([c534ad1](https://github.com/dargmuesli/nuxt-cookie-control/commit/c534ad1c5645436a8b3dc4cd07799d08bd627ec2))
* schedule release ([9039a80](https://github.com/dargmuesli/nuxt-cookie-control/commit/9039a8095e92790df34517d901dbdd7c5f1f1b32))
* schedule release ([f9643ad](https://github.com/dargmuesli/nuxt-cookie-control/commit/f9643ade7209f5419cc02074781cbbcf374f9e6d))
* schedule release ([58adf46](https://github.com/dargmuesli/nuxt-cookie-control/commit/58adf46ccb470816a2e1a57be10f28379d96618c))
* schedule release ([f5a9a26](https://github.com/dargmuesli/nuxt-cookie-control/commit/f5a9a26aea57f46391b4c4db66c48661cd9104d8))

## [8.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.2...8.0.0-beta.1) (2024-01-06)


### ⚠ BREAKING CHANGES

* **module:** require cookie id

### Features

* **module:** require cookie id ([1c415bc](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c415bc2a6fff71530b6e125d29dbdf7cbac0f60))

## [7.5.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.5.0...7.5.1) (2024-03-21)


### Bug Fixes

* implement feedback ([e3e54e8](https://github.com/dargmuesli/nuxt-cookie-control/commit/e3e54e8900371129416a06b8eaefc0564ec2cd52))

## [7.5.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.4.1...7.5.0) (2024-03-21)


### Features

* add initial recommended state management ([2a90fa9](https://github.com/dargmuesli/nuxt-cookie-control/commit/2a90fa9ab4adabc239eafbd3a8ba18a97b9f57ab))
* **cookie:** rename `initialRecommendedState` to `isPreselected` ([cb49528](https://github.com/dargmuesli/nuxt-cookie-control/commit/cb49528162d0ba4361d287c3f004cc18573d6db3))


### Bug Fixes

* **plugin:** correct cookie value usage ([6372499](https://github.com/dargmuesli/nuxt-cookie-control/commit/6372499713b7b3470e55bfff0617400047ae5cf4))

## [7.4.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.4.0...7.4.1) (2024-03-20)


### Bug Fixes

* schedule release ([ff94915](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff949157a60c8c501f89847a8da69b33b40b930f))

## [7.4.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.3.1...7.4.0) (2024-03-08)


### Features

* add BE locale ([38d3bd7](https://github.com/dargmuesli/nuxt-cookie-control/commit/38d3bd767dbdd2d2c8409638fb5d7b3df6b6b088))


### Bug Fixes

* formatting ([bd3330e](https://github.com/dargmuesli/nuxt-cookie-control/commit/bd3330ed320dfccb4f0c936e9cd72e33adb2769d))

## [7.3.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.3.0...7.3.1) (2024-03-06)


### Bug Fixes

* schedule release ([c534ad1](https://github.com/dargmuesli/nuxt-cookie-control/commit/c534ad1c5645436a8b3dc4cd07799d08bd627ec2))

## [7.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.7...7.3.0) (2024-02-23)


### Features

* **locale:** add zhCN Mainland China translation ([bc1c9ad](https://github.com/dargmuesli/nuxt-cookie-control/commit/bc1c9adf0a8b6302d76efbebf02ae2cdf3ca1c21))


### Bug Fixes

* **locale:** using "zh-CN" instead of "zhCN" ([a450413](https://github.com/dargmuesli/nuxt-cookie-control/commit/a4504130aba92850c86a6b3864d8e8cb68f14edd))

## [7.2.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.6...7.2.7) (2024-02-21)


### Bug Fixes

* schedule release ([9039a80](https://github.com/dargmuesli/nuxt-cookie-control/commit/9039a8095e92790df34517d901dbdd7c5f1f1b32))

## [7.2.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.5...7.2.6) (2024-02-13)


### Bug Fixes

* **nuxt:** remove config file ([6f99bea](https://github.com/dargmuesli/nuxt-cookie-control/commit/6f99beaec723548a468db94fac12e0cde7902edf))

## [7.2.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.4...7.2.5) (2024-01-31)


### Bug Fixes

* schedule release ([f9643ad](https://github.com/dargmuesli/nuxt-cookie-control/commit/f9643ade7209f5419cc02074781cbbcf374f9e6d))

## [7.2.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.3...7.2.4) (2024-01-17)


### Bug Fixes

* schedule release ([58adf46](https://github.com/dargmuesli/nuxt-cookie-control/commit/58adf46ccb470816a2e1a57be10f28379d96618c))

## [7.2.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.2...7.2.3) (2024-01-06)


### Bug Fixes

* schedule release ([f5a9a26](https://github.com/dargmuesli/nuxt-cookie-control/commit/f5a9a26aea57f46391b4c4db66c48661cd9104d8))

## [7.2.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.1...7.2.2) (2023-12-27)


### Bug Fixes

* schedule release ([6f34a4e](https://github.com/dargmuesli/nuxt-cookie-control/commit/6f34a4edf92d965fddb1aa55e8afc44ff5c2e481))
* schedule release ([7c43a06](https://github.com/dargmuesli/nuxt-cookie-control/commit/7c43a068360d31a48d2534230826d547f61985db))

## [7.2.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.2.0...7.2.1) (2023-12-20)


### Bug Fixes

* schedule release ([1b480c5](https://github.com/dargmuesli/nuxt-cookie-control/commit/1b480c5baaad98fc14f385a4a930a5fc567b365f))

## [7.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.5...7.2.0) (2023-12-08)


### Features

* **locale:** add ID - Bahasa(Indonesian) translation ([a4ab550](https://github.com/dargmuesli/nuxt-cookie-control/commit/a4ab550028a07bef6471ea7cbdb58db85ff91e1a))


### Bug Fixes

* **locale:** forgot type on LocaleStrings ([0d42235](https://github.com/dargmuesli/nuxt-cookie-control/commit/0d422354a06ef993ee5812df3fb2d83d0572aca7))
* **locale:** update follow linter rule ([ba98781](https://github.com/dargmuesli/nuxt-cookie-control/commit/ba987812f0d0c08f707a272dfa13aad8f3312919))

## [7.1.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.4...7.1.5) (2023-12-06)


### Bug Fixes

* schedule release ([089f1af](https://github.com/dargmuesli/nuxt-cookie-control/commit/089f1afa6cb3fdff79832c63d9e1526efe131674))

## [7.1.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.3...7.1.4) (2023-11-25)


### Bug Fixes

* change accept in ru locale ([339ce59](https://github.com/dargmuesli/nuxt-cookie-control/commit/339ce5977c469d9e2849ac984a663016a6b27f25))

## [7.1.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.2...7.1.3) (2023-11-22)


### Bug Fixes

* schedule release ([748d9db](https://github.com/dargmuesli/nuxt-cookie-control/commit/748d9db289aac20842e7cd71f3edbc79c47cefb6))

## [7.1.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.1...7.1.2) (2023-11-08)


### Bug Fixes

* import nuxt composables from [#imports](https://github.com/dargmuesli/nuxt-cookie-control/issues/imports) ([4765869](https://github.com/dargmuesli/nuxt-cookie-control/commit/476586957654aac464600d87ba538c0f0d585e5e))

## [7.1.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.1.0...7.1.1) (2023-11-02)


### Bug Fixes

* **package:** export runtime for `require` ([a0811b3](https://github.com/dargmuesli/nuxt-cookie-control/commit/a0811b31f618aa83d7279890c9e9ee7624ad1164))

## [7.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.0.2...7.1.0) (2023-11-02)


### Features

* **package:** export runtime ([dc73816](https://github.com/dargmuesli/nuxt-cookie-control/commit/dc738163512355e230ebaf13f6f97b391ca0e096))

## [7.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.0.1...7.0.2) (2023-11-01)


### Bug Fixes

* schedule release ([56397f4](https://github.com/dargmuesli/nuxt-cookie-control/commit/56397f468d2e380b986142830a87da43648cf152))

## [7.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.0.0...7.0.1) (2023-10-22)


### Bug Fixes

* schedule release ([2a0d5dd](https://github.com/dargmuesli/nuxt-cookie-control/commit/2a0d5ddbd6e074c6f592b0feaff142a8fe6f222b))

## [7.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.5.3...7.0.0) (2023-10-22)


### ⚠ BREAKING CHANGES

* `h2` replaces `h3` in `CookieControl.vue`

## [7.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/7.0.0-beta.1...7.0.0-beta.2) (2023-10-19)


### Bug Fixes

* **deps:** update ([#153](https://github.com/dargmuesli/nuxt-cookie-control/issues/153)) ([962aaab](https://github.com/dargmuesli/nuxt-cookie-control/commit/962aaab8690e80137c89088695c7b3238af4dbe9))
* schedule release ([10ba69c](https://github.com/dargmuesli/nuxt-cookie-control/commit/10ba69c77fc9e50c1205615689734f3527da6390))
* schedule release ([823266e](https://github.com/dargmuesli/nuxt-cookie-control/commit/823266e987d22eb2cd31aa125f8136f53044c465))

## [7.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.4-beta.1...7.0.0-beta.1) (2023-09-19)


### ⚠ BREAKING CHANGES

* **components:** correct heading order

### Bug Fixes

* **components:** correct heading order ([eb31470](https://github.com/dargmuesli/nuxt-cookie-control/commit/eb314707876ac29e4aab09318f5ad847936dff06))

## [6.4.4-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.3...6.4.4-beta.1) (2023-09-19)


### Bug Fixes

* **components:** correct landmark ([447550c](https://github.com/dargmuesli/nuxt-cookie-control/commit/447550c714a18ae7993f2723a5ed0f440a1d469a))

## [6.5.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.5.2...6.5.3) (2023-10-21)


### Bug Fixes

* schedule release ([c041472](https://github.com/dargmuesli/nuxt-cookie-control/commit/c041472b9abacc8595de311c99ee67f7a2964a80))

## [6.5.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.5.1...6.5.2) (2023-10-21)


### Bug Fixes

* **deps:** update dargmuesli/github-actions action to v1.1.6 ([397dbb9](https://github.com/dargmuesli/nuxt-cookie-control/commit/397dbb92ebb6e55348c8245c8d0e273ba7577e65))

## [6.5.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.5.0...6.5.1) (2023-10-21)


### Bug Fixes

* schedule release ([ff8b10d](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff8b10dff5a66106b7209bc60dfd4374cdebf517))

## [6.5.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.6...6.5.0) (2023-10-21)


### Features

* implement cookie slot ([#151](https://github.com/dargmuesli/nuxt-cookie-control/issues/151)) ([782c1b9](https://github.com/dargmuesli/nuxt-cookie-control/commit/782c1b9f4125494ce962033ac9ed2f38cd1ee491))

## [6.4.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.5...6.4.6) (2023-10-19)


### Bug Fixes

* **deps:** update ([#153](https://github.com/dargmuesli/nuxt-cookie-control/issues/153)) ([962aaab](https://github.com/dargmuesli/nuxt-cookie-control/commit/962aaab8690e80137c89088695c7b3238af4dbe9))

## [6.4.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.4...6.4.5) (2023-10-11)


### Bug Fixes

* schedule release ([10ba69c](https://github.com/dargmuesli/nuxt-cookie-control/commit/10ba69c77fc9e50c1205615689734f3527da6390))

## [6.4.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.3...6.4.4) (2023-09-27)


### Bug Fixes

* schedule release ([823266e](https://github.com/dargmuesli/nuxt-cookie-control/commit/823266e987d22eb2cd31aa125f8136f53044c465))

## [6.4.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.2...6.4.3) (2023-09-18)


### Bug Fixes

* **deps:** extend dependency range ([531f3e6](https://github.com/dargmuesli/nuxt-cookie-control/commit/531f3e6f2c547b6bb0fcd1cc3555010e18fb41ea))

## [6.4.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.1...6.4.2) (2023-09-06)


### Bug Fixes

* schedule release ([6993c42](https://github.com/dargmuesli/nuxt-cookie-control/commit/6993c428f01a70490df8bd75810a2cf099b594f9))

## [6.4.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.4.0...6.4.1) (2023-08-23)


### Bug Fixes

* schedule release ([54706eb](https://github.com/dargmuesli/nuxt-cookie-control/commit/54706eb5d2403f860874a8f26e9eac7f471a50e6))

# [6.4.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.3.1...6.4.0) (2023-08-15)


### Features

* **locale:** add CA - Catalan translation ([#118](https://github.com/dargmuesli/nuxt-cookie-control/issues/118)) ([ed08caf](https://github.com/dargmuesli/nuxt-cookie-control/commit/ed08cafa14c7bf6b7719b8cd229750c3ae31c7e9))

## [6.3.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.3.0...6.3.1) (2023-08-14)


### Bug Fixes

* **components:** do not add show all optional cookies as enabled when `isIframeBlocked` is enabled ([#117](https://github.com/dargmuesli/nuxt-cookie-control/issues/117)) ([6af3a1c](https://github.com/dargmuesli/nuxt-cookie-control/commit/6af3a1c25de12cb2f106cd3e894e7a24b10d4c23))

# [6.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.2.0...6.3.0) (2023-08-10)


### Features

* **package:** add types export ([420fe0b](https://github.com/dargmuesli/nuxt-cookie-control/commit/420fe0b823007fc180465c126da66098de37da57))

# [6.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.6...6.2.0) (2023-08-09)


### Features

* **package:** add funding link ([27635f5](https://github.com/dargmuesli/nuxt-cookie-control/commit/27635f5420da3cfd3f7017473df2cebeffd4bf6f))

## [6.1.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.5...6.1.6) (2023-08-09)


### Bug Fixes

* schedule release ([cd5dda3](https://github.com/dargmuesli/nuxt-cookie-control/commit/cd5dda3ea114d4ac85142e2601331f6243fdb5b4))

## [6.1.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.4...6.1.5) (2023-07-26)


### Bug Fixes

* **plugin:** set type on plugin definition ([a5dd440](https://github.com/dargmuesli/nuxt-cookie-control/commit/a5dd4405cd40b66800426ae9a206ef6191758629))

## [6.1.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.3...6.1.4) (2023-07-26)


### Bug Fixes

* export types ([#112](https://github.com/dargmuesli/nuxt-cookie-control/issues/112)) ([b526977](https://github.com/dargmuesli/nuxt-cookie-control/commit/b526977d62402baaa312411ca39397b0658487b5))

## [6.1.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.2...6.1.3) (2023-07-21)


### Bug Fixes

* **locale:** correct hungarian translations ([ba9ae49](https://github.com/dargmuesli/nuxt-cookie-control/commit/ba9ae499aed72e0f80737d116e63c6dfdf81e489))

## [6.1.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.1...6.1.2) (2023-07-19)


### Bug Fixes

* **components:** add missing imports ([#110](https://github.com/dargmuesli/nuxt-cookie-control/issues/110)) ([ee25d8c](https://github.com/dargmuesli/nuxt-cookie-control/commit/ee25d8c6f69a6ae6b0e140f31c65b45556b9483a))

## [6.1.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.1.0...6.1.1) (2023-07-12)


### Bug Fixes

* **vite:** support iframe blocking ([#88](https://github.com/dargmuesli/nuxt-cookie-control/issues/88)) ([8ab8b7a](https://github.com/dargmuesli/nuxt-cookie-control/commit/8ab8b7a2311d623c9383c7d41a194ec0184c9c03))

# [6.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/6.0.0...6.1.0) (2023-07-12)


### Features

* **i18n:** add Romanian translation ([#103](https://github.com/dargmuesli/nuxt-cookie-control/issues/103)) ([caf9fc5](https://github.com/dargmuesli/nuxt-cookie-control/commit/caf9fc5a3c0a976f044592c4f41ff37294a3b03a))

# [6.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.10.4...6.0.0) (2023-07-12)


* feat!: release v6 (#81) ([feb598a](https://github.com/dargmuesli/nuxt-cookie-control/commit/feb598a7d88b8985fa2f4a1239f6d3f781e299ef)), closes [#81](https://github.com/dargmuesli/nuxt-cookie-control/issues/81) [#100](https://github.com/dargmuesli/nuxt-cookie-control/issues/100) [#106](https://github.com/dargmuesli/nuxt-cookie-control/issues/106)


### BREAKING CHANGES

* Setting an initial state for a cookie (i.e. enabled instead of disabled) was never properly implemented. To avoid confusion, this setting is removed. It continues to be possible to set `isIframeBlocked` true, though as of 2022-03-30 it is not yet implemented for vite (https://github.com/dargmuesli/nuxt-cookie-control/issues/79).

* chore(deps): update dependency typescript to v5.0.3

* chore(deps): update dependency @nuxt/kit to v3.3.3

* chore(deps): update dependency nuxt to v3.3.3

* chore(deps): update dargmuesli/github-actions action to v0.35.6

* chore(deps): update dependency webpack to v5.78.0

* chore(deps): update dependency lint-staged to v13.2.1

* chore(deps): update dependency typescript to v5.0.4

* chore(deps): update dependency eslint to v8.38.0

* chore(deps): update dependency @nuxt/kit to v3.4.0

* chore(deps): update dargmuesli/github-actions action to v0.35.7

* chore(deps): update dependency @nuxt/module-builder to v0.3.0

* chore(deps): update dependency webpack to v5.79.0

* chore(deps): update dependency @nuxt/kit to v3.4.1

* chore(deps): update dependency nuxt to v3.4.1

* chore(deps): lock file maintenance

* chore(deps): update dargmuesli/github-actions action to v0.35.8

* chore(deps): update dependency webpack to v5.80.0

* chore(deps): update dependency @nuxt/kit to v3.4.2

* chore(deps): update dependency nuxt to v3.4.2

* chore(deps): update dependency vue-tsc to v1.4.1

* chore(deps): update dependency vue-tsc to v1.4.2

* chore(deps): update dependency js-cookie to v3.0.4

* chore(deps): update dependency eslint to v8.39.0

* chore(deps): update dependency vue-tsc to v1.4.3

* chore(deps): update dependency vue-tsc to v1.4.4

* chore(deps): update dependency prettier to v2.8.8

* chore(deps): update dargmuesli/github-actions action to v0.36.0

* chore(deps): update dependency js-cookie to v3.0.5

* chore(deps): update dargmuesli/github-actions action to v0.37.2

* chore(deps): update dargmuesli/github-actions action to v0.37.3

* chore(deps): update dependency lint-staged to v13.2.2

* chore(deps): update dependency webpack to v5.81.0

* chore(deps): update dependency vue-tsc to v1.6.0

* chore(deps): update dependency vue-tsc to v1.6.1

* chore(deps): update dependency @nuxt/kit to v3.4.3

* chore(deps): update dependency nuxt to v3.4.3

* chore(deps): lock file maintenance

* chore(deps): update dependency vue-tsc to v1.6.2

* chore(deps): update dependency @nuxt/module-builder to v0.3.1

* chore(deps): update dependency vue-tsc to v1.6.3

* chore(deps): update dargmuesli/github-actions action to v0.37.4

* chore(deps): update dependency webpack to v5.82.0

* chore(deps): update dependency vue-tsc to v1.6.4

* chore(deps): update dependency eslint to v8.40.0

* chore(deps): update pnpm to v8.5.0

* chore(deps): update dargmuesli/github-actions action to v0.38.1

* chore(deps): update dependency webpack to v5.82.1
* remove stale `domain` configuration option
feat: add `cookieOptions` configuration option

Co-authored-by: Jonas Thelemann <e-mail@jonas-thelemann.de>

## [5.10.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.10.3...5.10.4) (2023-07-12)


### Bug Fixes

* schedule release ([ed5fe4e](https://github.com/dargmuesli/nuxt-cookie-control/commit/ed5fe4e30f776d36009ff89e7777aee08f5412cf))

## [5.10.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.10.2...5.10.3) (2023-06-28)


### Bug Fixes

* schedule release ([e5ba71f](https://github.com/dargmuesli/nuxt-cookie-control/commit/e5ba71f84c3878a71beb0bc10ff27da862d1cac1))

## [5.10.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.10.1...5.10.2) (2023-06-21)


### Bug Fixes

* schedule release ([8603c1d](https://github.com/dargmuesli/nuxt-cookie-control/commit/8603c1d99f6fe2ffdc85b701a5e809a1add7181b))

## [5.10.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.10.0...5.10.1) (2023-06-08)


### Bug Fixes

* correct imports ([426f23d](https://github.com/dargmuesli/nuxt-cookie-control/commit/426f23dc03e59b61ed5c086efe2f6ffb123b2488))

# [5.10.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.9.3...5.10.0) (2023-06-08)


### Features

* **deps:** remove js-cookie ([#102](https://github.com/dargmuesli/nuxt-cookie-control/issues/102)) ([6f1371b](https://github.com/dargmuesli/nuxt-cookie-control/commit/6f1371ba719e63e482cb7e0dcceeb18bf8b5ba9e))

## [5.9.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.9.2...5.9.3) (2023-05-31)


### Bug Fixes

* schedule release ([4eebf37](https://github.com/dargmuesli/nuxt-cookie-control/commit/4eebf376158f39416e5f6b4a550df0f7c79965c5))

## [5.9.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.9.1...5.9.2) (2023-05-24)


### Bug Fixes

* schedule release ([a91f733](https://github.com/dargmuesli/nuxt-cookie-control/commit/a91f7334d5185317d09285f42f6da6e5caf9f049))

## [5.9.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.9.0...5.9.1) (2023-05-11)


### Bug Fixes

* **cookie-control:** remove `defineExpose` import ([#99](https://github.com/dargmuesli/nuxt-cookie-control/issues/99)) ([1c600f5](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c600f5c7de989459d87a5fdd5b8eb5f46a91f36))

# [5.9.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.5...5.9.0) (2023-05-10)


### Features

* **locale:** added Serbian locale ([#96](https://github.com/dargmuesli/nuxt-cookie-control/issues/96)) ([8269e63](https://github.com/dargmuesli/nuxt-cookie-control/commit/8269e6396c7e49b879f73333922b125e25eb1a7f))

## [5.8.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.4...5.8.5) (2023-05-05)


### Bug Fixes

* **package:** move development commands to playground ([a8dd5dc](https://github.com/dargmuesli/nuxt-cookie-control/commit/a8dd5dc1da2412a4919175c4ebe1a1671905dbde))

## [5.8.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.3...5.8.4) (2023-05-05)


### Bug Fixes

* **package:** workaround jiti bug ([2b7952b](https://github.com/dargmuesli/nuxt-cookie-control/commit/2b7952b724b13987295864a04b9b947aa98862c0))

## [5.8.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.2...5.8.3) (2023-05-05)


### Bug Fixes

* **nuxt:** revert prepare playground on install ([10b04d7](https://github.com/dargmuesli/nuxt-cookie-control/commit/10b04d729e10c72269f531de9aa58a370f7c128a))
* **package:** prepare playground on install ([6e0cebe](https://github.com/dargmuesli/nuxt-cookie-control/commit/6e0cebe98ab2c5ecced9d4888abb92bc3c0db229))

## [5.8.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.1...5.8.2) (2023-05-05)


### Bug Fixes

* **package:** readd module build stubbing to prepack script ([bdb70ba](https://github.com/dargmuesli/nuxt-cookie-control/commit/bdb70ba3d7a3e9b41737ce8b3cca47ca6ec72449))

## [5.8.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.8.0...5.8.1) (2023-05-05)


### Bug Fixes

* **package:** allow node engine starting from v16 ([dc30a25](https://github.com/dargmuesli/nuxt-cookie-control/commit/dc30a25ccb03a99da4433a38c7a445c8ad24d020))

# [5.8.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.7.1...5.8.0) (2023-05-05)


### Features

* **lang:** Add Bulgarian language ([#94](https://github.com/dargmuesli/nuxt-cookie-control/issues/94)) ([8ed4f86](https://github.com/dargmuesli/nuxt-cookie-control/commit/8ed4f86f48dcb9d550807c9e600b633fb3977514))

## [5.7.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.7.0...5.7.1) (2023-05-03)


### Bug Fixes

* schedule release ([9f64026](https://github.com/dargmuesli/nuxt-cookie-control/commit/9f64026c0e0c06c332dd6719dacd8c68f0e35795))

# [5.7.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.6.0...5.7.0) (2023-04-21)


### Features

* **method:** add define Expose - make methods available to parent component ([#89](https://github.com/dargmuesli/nuxt-cookie-control/issues/89)) ([466bdd8](https://github.com/dargmuesli/nuxt-cookie-control/commit/466bdd80c8ff8d06ff7d7f7b12e2d3f329084cb1))

# [5.6.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.5.0...5.6.0) (2023-04-13)


### Features

* **i18n:** add Occitan language ([#87](https://github.com/dargmuesli/nuxt-cookie-control/issues/87)) ([e1009b7](https://github.com/dargmuesli/nuxt-cookie-control/commit/e1009b7bbadd9b5f8bb772355f7e8596c439089a))

# [5.5.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.4.0...5.5.0) (2023-04-13)


### Features

* **modal:** close on click outside ([#86](https://github.com/dargmuesli/nuxt-cookie-control/issues/86)) ([0147e3d](https://github.com/dargmuesli/nuxt-cookie-control/commit/0147e3deb469285d04d673313c2da860fff2b1a1))

# [5.4.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.3.0...5.4.0) (2023-04-11)


### Features

* add "isModalForced" to ModuleOptions ([#78](https://github.com/dargmuesli/nuxt-cookie-control/issues/78)) ([341ac73](https://github.com/dargmuesli/nuxt-cookie-control/commit/341ac73f29eb3653704b065a882e58022d355df2))

# [5.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.2.3...5.3.0) (2023-04-05)


### Features

* **locale:** add PL - Polish translation ([52b740c](https://github.com/dargmuesli/nuxt-cookie-control/commit/52b740c83a27f9bfc95b78b6b307c6bc3072f02e))

## [5.2.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.2.2...5.2.3) (2023-04-04)


### Bug Fixes

* **locales:** add missing indication for `fi` ([25aa636](https://github.com/dargmuesli/nuxt-cookie-control/commit/25aa636f7724919aee6ffcbdbc5926075e66d31a))

## [5.2.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.2.1...5.2.2) (2023-03-24)


### Bug Fixes

* **module:** use nuxt resolver rather than node:path resolve ([799eea6](https://github.com/dargmuesli/nuxt-cookie-control/commit/799eea67a3fbf88ae237858b5b5f9bb475093b88))

## [5.2.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.2.0...5.2.1) (2023-03-22)


### Bug Fixes

* **release:** schedule release ([e870bb1](https://github.com/dargmuesli/nuxt-cookie-control/commit/e870bb1944751cfc5efc7df2e1420bc9be9e9c61))

# [5.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.1.0...5.2.0) (2023-03-12)


### Features

* **lang:** add Finnish locale (fi) ([9d0daee](https://github.com/dargmuesli/nuxt-cookie-control/commit/9d0daee3f637984ccff0ace64cb95f96d5d0871a)), closes [#1337](https://github.com/dargmuesli/nuxt-cookie-control/issues/1337)

# [5.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.2...5.1.0) (2023-03-02)


### Features

* **locale:** add Swedish locale ([20a4281](https://github.com/dargmuesli/nuxt-cookie-control/commit/20a4281c58cd32934ec8fd56565eb8696ba7a341))

## [5.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.1...5.0.2) (2023-03-01)


### Bug Fixes

* **module:** import with pathToFileURL ([33cc7fa](https://github.com/dargmuesli/nuxt-cookie-control/commit/33cc7fa650d2c17c72b8a0d1a16108c0c4092946))

## [5.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0...5.0.1) (2023-03-01)


### Bug Fixes

* don't include `css-vars-ponyfill` chunk if not enabled ([56e37b1](https://github.com/dargmuesli/nuxt-cookie-control/commit/56e37b13727abdb9db1203082665d21558341de6))

# [5.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.6.1...5.0.0) (2023-02-27)


### Bug Fixes

* **cookie-control:** correct toggle interactivity ([a43583f](https://github.com/dargmuesli/nuxt-cookie-control/commit/a43583f8f5b4b262a0bb97398580c4939d73bea2))
* **playground:** resolve own package as development dependency ([2fbe156](https://github.com/dargmuesli/nuxt-cookie-control/commit/2fbe15656192c7fdf80a30a8209aa91580b70ec2))
* **styles:** correct padding and gap ([bba6c16](https://github.com/dargmuesli/nuxt-cookie-control/commit/bba6c162e42c0e515c2a6144275ac91e7c3c0ca9))


* feat(styles)!: use gap ([9be04f1](https://github.com/dargmuesli/nuxt-cookie-control/commit/9be04f1ad5d11b0713066133c49a09edb3e005e4))
* feat(ponyfill)!: disable by default and rename ([4a84f81](https://github.com/dargmuesli/nuxt-cookie-control/commit/4a84f81d0ed13c9e589481415562ca3c3bbffa79))


### Features

* add wcag text ([4d00f7d](https://github.com/dargmuesli/nuxt-cookie-control/commit/4d00f7d8f366b281fd8755f200e645f7a7a9bd0a))
* **checkbox:** use button with interactive semantics ([80fcf05](https://github.com/dargmuesli/nuxt-cookie-control/commit/80fcf05b7ddbb19b7ecdb4d0ec0bd2276f402ee4)), closes [#41](https://github.com/dargmuesli/nuxt-cookie-control/issues/41)
* **cookie:** allow to add links ([f91f889](https://github.com/dargmuesli/nuxt-cookie-control/commit/f91f88979a41b6a46bb8dde96b7aba61388a7e8c)), closes [#26](https://github.com/dargmuesli/nuxt-cookie-control/issues/26)
* **cookie:** shorten default cookie names ([7d2c856](https://github.com/dargmuesli/nuxt-cookie-control/commit/7d2c8566018a7e0e5847a8f5855c034f84f79f68))
* **cookie:** split by `|` ([ff25117](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff25117065a0623aeb18bdff1e39e81b221a89be))
* **css:** add focus ring color ([d3a09b0](https://github.com/dargmuesli/nuxt-cookie-control/commit/d3a09b00facd87ef062aa863185aca4dcdb1ce0e))
* show banner again once cookies are added or removed ([bf03cbc](https://github.com/dargmuesli/nuxt-cookie-control/commit/bf03cbca88518d351baabadfc75f478f89cea7db)), closes [#27](https://github.com/dargmuesli/nuxt-cookie-control/issues/27)


### BREAKING CHANGES

* - change padding, margins and gap for display flex
* - rename module option `isCssPolyfillEnabled` to `isCssPonyfillEnabled`
- set module option `isCssPonyfillEnabled` default to `false`

# [5.0.0-beta.8](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.7...5.0.0-beta.8) (2023-02-27)


### Bug Fixes

* **module:** correct locale text input ([8fe4402](https://github.com/dargmuesli/nuxt-cookie-control/commit/8fe4402af567c634cb31cfffdc33af1bb4679412)), closes [#46](https://github.com/dargmuesli/nuxt-cookie-control/issues/46)

# [5.0.0-beta.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.6...5.0.0-beta.7) (2023-02-24)


### Bug Fixes

* **styles:** correct padding and gap ([bba6c16](https://github.com/dargmuesli/nuxt-cookie-control/commit/bba6c162e42c0e515c2a6144275ac91e7c3c0ca9))

# [5.0.0-beta.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.5...5.0.0-beta.6) (2023-02-24)


### Features

* **cookie:** allow to add links ([f91f889](https://github.com/dargmuesli/nuxt-cookie-control/commit/f91f88979a41b6a46bb8dde96b7aba61388a7e8c)), closes [#26](https://github.com/dargmuesli/nuxt-cookie-control/issues/26)

# [5.0.0-beta.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.4...5.0.0-beta.5) (2023-02-24)


### Bug Fixes

* **cookie-control:** correct toggle interactivity ([a43583f](https://github.com/dargmuesli/nuxt-cookie-control/commit/a43583f8f5b4b262a0bb97398580c4939d73bea2))


### Features

* **cookie:** shorten default cookie names ([7d2c856](https://github.com/dargmuesli/nuxt-cookie-control/commit/7d2c8566018a7e0e5847a8f5855c034f84f79f68))
* **cookie:** split by `|` ([ff25117](https://github.com/dargmuesli/nuxt-cookie-control/commit/ff25117065a0623aeb18bdff1e39e81b221a89be))
* show banner again once cookies are added or removed ([bf03cbc](https://github.com/dargmuesli/nuxt-cookie-control/commit/bf03cbca88518d351baabadfc75f478f89cea7db)), closes [#27](https://github.com/dargmuesli/nuxt-cookie-control/issues/27)

# [5.0.0-beta.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.3...5.0.0-beta.4) (2023-02-24)


### Features

* add wcag text ([4d00f7d](https://github.com/dargmuesli/nuxt-cookie-control/commit/4d00f7d8f366b281fd8755f200e645f7a7a9bd0a))
* **checkbox:** use button with interactive semantics ([80fcf05](https://github.com/dargmuesli/nuxt-cookie-control/commit/80fcf05b7ddbb19b7ecdb4d0ec0bd2276f402ee4)), closes [#41](https://github.com/dargmuesli/nuxt-cookie-control/issues/41)
* **css:** add focus ring color ([d3a09b0](https://github.com/dargmuesli/nuxt-cookie-control/commit/d3a09b00facd87ef062aa863185aca4dcdb1ce0e))

# [5.0.0-beta.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.2...5.0.0-beta.3) (2023-02-24)


### Bug Fixes

* **playground:** resolve own package as development dependency ([2fbe156](https://github.com/dargmuesli/nuxt-cookie-control/commit/2fbe15656192c7fdf80a30a8209aa91580b70ec2))
* **release:** schedule release ([40a9795](https://github.com/dargmuesli/nuxt-cookie-control/commit/40a9795c9e295ea96ed492acd85b613db077ce45))


### Features

* **i18n:** adapt new locale format for Turkish translation ([9111d9c](https://github.com/dargmuesli/nuxt-cookie-control/commit/9111d9cc02a5db4b307b9fee57ffebadd9de2027))
* **i18n:** add Turkish translation ([8dd647c](https://github.com/dargmuesli/nuxt-cookie-control/commit/8dd647c6030911857976def4667f7eb1631783c2))
* **ko:** Add Korean Cookie message ([983c3e7](https://github.com/dargmuesli/nuxt-cookie-control/commit/983c3e7c02120778151a6e4c5f0b001833b11f9e))
* **lang:** Add Danish language ([df8143b](https://github.com/dargmuesli/nuxt-cookie-control/commit/df8143b369412f1fe597d8f932a44e7d9a586096))
* **locale:** add Azerbaijani ([1bf8609](https://github.com/dargmuesli/nuxt-cookie-control/commit/1bf860944886cb4348cac0c47bd9d7c45d0a30ab))
* **locale:** add Czech and Slovak locales ([5db470c](https://github.com/dargmuesli/nuxt-cookie-control/commit/5db470ca5b8c1fd131be8a52f4c218762374f72f))
* **locale:** add Lithuanian locales ([db8a85e](https://github.com/dargmuesli/nuxt-cookie-control/commit/db8a85e19b124037c3351ed4488292d424ff5882))
* Updated bannerDescription translation for Azerbaijani language ([#35](https://github.com/dargmuesli/nuxt-cookie-control/issues/35)) ([b2c2977](https://github.com/dargmuesli/nuxt-cookie-control/commit/b2c297752673b678a128af0222de226e23462f4d))

# [5.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/5.0.0-beta.1...5.0.0-beta.2) (2023-01-29)


### Bug Fixes

* **locale:** correct language switch reactivity ([5957224](https://github.com/dargmuesli/nuxt-cookie-control/commit/5957224e59311d7a18d4449ca962c2dadd9d2ff3))


* feat(styles)!: use gap ([9be04f1](https://github.com/dargmuesli/nuxt-cookie-control/commit/9be04f1ad5d11b0713066133c49a09edb3e005e4))


### BREAKING CHANGES

* - change padding, margins and gap for display flex

# [5.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.2...5.0.0-beta.1) (2023-01-29)


* feat(ponyfill)!: disable by default and rename ([4a84f81](https://github.com/dargmuesli/nuxt-cookie-control/commit/4a84f81d0ed13c9e589481415562ca3c3bbffa79))


### BREAKING CHANGES

* - rename module option `isCssPolyfillEnabled` to `isCssPonyfillEnabled`
- set module option `isCssPonyfillEnabled` default to `false`

## [4.6.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.6.0...4.6.1) (2023-02-24)


### Bug Fixes

* **module:** correct locale text input ([8fe4402](https://github.com/dargmuesli/nuxt-cookie-control/commit/8fe4402af567c634cb31cfffdc33af1bb4679412)), closes [#46](https://github.com/dargmuesli/nuxt-cookie-control/issues/46)

# [4.6.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.5.0...4.6.0) (2023-02-24)


### Features

* **i18n:** adapt new locale format for Turkish translation ([9111d9c](https://github.com/dargmuesli/nuxt-cookie-control/commit/9111d9cc02a5db4b307b9fee57ffebadd9de2027))
* **i18n:** add Turkish translation ([8dd647c](https://github.com/dargmuesli/nuxt-cookie-control/commit/8dd647c6030911857976def4667f7eb1631783c2))

# [4.5.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.4.1...4.5.0) (2023-02-24)


### Features

* **locale:** add Lithuanian locales ([db8a85e](https://github.com/dargmuesli/nuxt-cookie-control/commit/db8a85e19b124037c3351ed4488292d424ff5882))

## [4.4.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.4.0...4.4.1) (2023-02-15)


### Bug Fixes

* **release:** schedule release ([40a9795](https://github.com/dargmuesli/nuxt-cookie-control/commit/40a9795c9e295ea96ed492acd85b613db077ce45))

# [4.4.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.3.0...4.4.0) (2023-02-07)


### Features

* **locale:** add Czech and Slovak locales ([5db470c](https://github.com/dargmuesli/nuxt-cookie-control/commit/5db470ca5b8c1fd131be8a52f4c218762374f72f))

# [4.3.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.2.0...4.3.0) (2023-02-02)


### Features

* Updated bannerDescription translation for Azerbaijani language ([#35](https://github.com/dargmuesli/nuxt-cookie-control/issues/35)) ([b2c2977](https://github.com/dargmuesli/nuxt-cookie-control/commit/b2c297752673b678a128af0222de226e23462f4d))

# [4.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.1.0...4.2.0) (2023-02-02)


### Features

* **ko:** Add Korean Cookie message ([983c3e7](https://github.com/dargmuesli/nuxt-cookie-control/commit/983c3e7c02120778151a6e4c5f0b001833b11f9e))
* **locale:** add Azerbaijani ([1bf8609](https://github.com/dargmuesli/nuxt-cookie-control/commit/1bf860944886cb4348cac0c47bd9d7c45d0a30ab))

# [4.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.3...4.1.0) (2023-02-01)


### Features

* **lang:** Add Danish language ([df8143b](https://github.com/dargmuesli/nuxt-cookie-control/commit/df8143b369412f1fe597d8f932a44e7d9a586096))

## [4.0.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.2...4.0.3) (2023-01-29)


### Bug Fixes

* **locale:** correct language switch reactivity ([5957224](https://github.com/dargmuesli/nuxt-cookie-control/commit/5957224e59311d7a18d4449ca962c2dadd9d2ff3))

## [4.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.1...4.0.2) (2023-01-29)


### Bug Fixes

* **locale:** simplify german cookie manage string ([df4899d](https://github.com/dargmuesli/nuxt-cookie-control/commit/df4899d165a0aa5c57bb7a178a1460a2564e91e3))

## [4.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.0...4.0.1) (2023-01-29)


### Bug Fixes

* **component:** remove color set check ([3d942ed](https://github.com/dargmuesli/nuxt-cookie-control/commit/3d942ed9388ceff0d6e8577173ae302cdc1dd5f5)), closes [#31](https://github.com/dargmuesli/nuxt-cookie-control/issues/31)
* **types:** set all module options defined ([65a183e](https://github.com/dargmuesli/nuxt-cookie-control/commit/65a183edf57260fc2b3ee3730264d62137a2a33d))

# [4.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0...4.0.0) (2023-01-29)


### Bug Fixes

* **locale:** revert decline all translation ([fd09a21](https://github.com/dargmuesli/nuxt-cookie-control/commit/fd09a2113298ff78f201983e0760803b028e11fe))


* feat(locale)!: rework locale strings ([abd302b](https://github.com/dargmuesli/nuxt-cookie-control/commit/abd302b80a9b38cb5f52762f8c0494ceb457609f))


### BREAKING CHANGES

* - add `accept` locale string
- rename `acceptNecessary` locale string to`decline`
- rename `barDescription` locale string to `bannerDescription`
- rename `barTitle` locale string to `bannerTitle`
- rename `blockedIframe` locale string to `iframeBlocked`
- rename `functional` locale string to `cookiesFunctional`
- rename `necessary` locale string to `cookiesNecessary`
- rename `optional` locale string to `cookiesOptional`
- remove `none` locale string, do not show empty cookie types
- rename `unsaved` locale string to `settingsUnsaved`

# [4.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/4.0.0-beta.1...4.0.0-beta.2) (2023-01-18)


### Bug Fixes

* **locale:** revert decline all translation ([fd09a21](https://github.com/dargmuesli/nuxt-cookie-control/commit/fd09a2113298ff78f201983e0760803b028e11fe))

# [4.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0...4.0.0-beta.1) (2023-01-18)


* feat(locale)!: rework locale strings ([abd302b](https://github.com/dargmuesli/nuxt-cookie-control/commit/abd302b80a9b38cb5f52762f8c0494ceb457609f))


### BREAKING CHANGES

* - add `accept` locale string
- rename `acceptNecessary` locale string to`decline`
- rename `barDescription` locale string to `bannerDescription`
- rename `barTitle` locale string to `bannerTitle`
- rename `blockedIframe` locale string to `iframeBlocked`
- rename `functional` locale string to `cookiesFunctional`
- rename `necessary` locale string to `cookiesNecessary`
- rename `optional` locale string to `cookiesOptional`
- remove `none` locale string, do not show empty cookie types
- rename `unsaved` locale string to `settingsUnsaved`

# [3.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.4...3.0.0) (2023-01-14)


### Bug Fixes

* **cookie-control:** correct local cloned state configuration usage ([393d59f](https://github.com/dargmuesli/nuxt-cookie-control/commit/393d59f0d077ff5674738336c9046f2c59174c36))
* **cookie-control:** properly save partial cookie configurations ([ebb396e](https://github.com/dargmuesli/nuxt-cookie-control/commit/ebb396ee715ea7dc942ddb001bd4bed39579c9e9))
* **cookie-control:** update local configuration on global change ([8a253eb](https://github.com/dargmuesli/nuxt-cookie-control/commit/8a253ebc8ca9eb39e68f1b164c5d7a2edfef825b))
* **cookie:** set same-site to strict ([0ab00f7](https://github.com/dargmuesli/nuxt-cookie-control/commit/0ab00f7fca5c304e9cc4d747cb0b908c74e7172d))
* **locale:** correct decline string ([f7bce65](https://github.com/dargmuesli/nuxt-cookie-control/commit/f7bce65d90faf7df73cd332843a30dc6459131a1))
* **module:** remove unused Nuxt 2 code ([bd7b234](https://github.com/dargmuesli/nuxt-cookie-control/commit/bd7b234e28037b5f02293074a45b6d53434f9125))
* **playground:** correct locale type ([189e937](https://github.com/dargmuesli/nuxt-cookie-control/commit/189e9378a60df1eebb302fe6c295028f1866b507))
* use js-cookie outside component ([9b689d9](https://github.com/dargmuesli/nuxt-cookie-control/commit/9b689d9ef7742f4ffcc4bdd334b23fa8d751ab14))


* feat!: rework control persistence ([7631391](https://github.com/dargmuesli/nuxt-cookie-control/commit/7631391b8c06dc7bff897aa76814a02a27d5d74f))
* feat(plugin)!: do not initialize cookies ([2d85581](https://github.com/dargmuesli/nuxt-cookie-control/commit/2d85581b3ad4b22ab52257872e046cf9d606a6ef))
* feat!: remove page reload ([9b85dd9](https://github.com/dargmuesli/nuxt-cookie-control/commit/9b85dd985ef6117847e68ee109b237739682b85a))


### Features

* add module option to switch target id visibility ([4264052](https://github.com/dargmuesli/nuxt-cookie-control/commit/42640529820b6e43a2cffcaf8880090db384d44c))


### BREAKING CHANGES

* control persistence is reworked completely, see changes below
- change own cookie names from `(cookie_control_consent, cookie_control_enabled_cookies)` to `(cookie_control_is_consent_given, cookie_control_cookies_enabled_ids)`
- remove methods `useAcceptNecessary`, `acceptNecessary`, `useSetConsent`, `getCookieControlConsent`, `clearCookies`, `setHead`, `setConsent`, `setCookies`
- state properties `cookiesEnabled`, `cookiesEnabledIds` and `isConsentGiven` can be undefined
- include required cookies in enabled cookie list

feat:
- add ability to customize module's own cookie names and expiry
- add method `getCookieIds`

fix:
- correct display of unsaved changes hint
- properly initialize state by reading from cookies
* no cookie is being saved until a user allows cookies to be saved. You now need to check for existence of cookie control's own cookies.
* decide if you need a page reload on cookie configuration change yourself instead! Simply `watch` enabled cookies for changes you wish a page reload for and execute it in your client's code instead of having page reloads forced upon you.

# [3.0.0-beta.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.6...3.0.0-beta.7) (2023-01-14)


### Bug Fixes

* **cookie:** set same-site to strict ([0ab00f7](https://github.com/dargmuesli/nuxt-cookie-control/commit/0ab00f7fca5c304e9cc4d747cb0b908c74e7172d))

# [3.0.0-beta.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.5...3.0.0-beta.6) (2023-01-14)


### Bug Fixes

* use js-cookie outside component ([9b689d9](https://github.com/dargmuesli/nuxt-cookie-control/commit/9b689d9ef7742f4ffcc4bdd334b23fa8d751ab14))

# [3.0.0-beta.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.4...3.0.0-beta.5) (2023-01-14)


### Bug Fixes

* **cookie-control:** properly save partial cookie configurations ([ebb396e](https://github.com/dargmuesli/nuxt-cookie-control/commit/ebb396ee715ea7dc942ddb001bd4bed39579c9e9))

# [3.0.0-beta.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.3...3.0.0-beta.4) (2023-01-14)


### Bug Fixes

* **cookie-control:** update local configuration on global change ([8a253eb](https://github.com/dargmuesli/nuxt-cookie-control/commit/8a253ebc8ca9eb39e68f1b164c5d7a2edfef825b))


### Features

* add module option to switch target id visibility ([4264052](https://github.com/dargmuesli/nuxt-cookie-control/commit/42640529820b6e43a2cffcaf8880090db384d44c))

# [3.0.0-beta.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.2...3.0.0-beta.3) (2023-01-14)


### Bug Fixes

* **cookie-control:** correct local cloned state configuration usage ([393d59f](https://github.com/dargmuesli/nuxt-cookie-control/commit/393d59f0d077ff5674738336c9046f2c59174c36))
* **playground:** correct locale type ([189e937](https://github.com/dargmuesli/nuxt-cookie-control/commit/189e9378a60df1eebb302fe6c295028f1866b507))

# [3.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/3.0.0-beta.1...3.0.0-beta.2) (2023-01-14)


### Bug Fixes

* **locale:** correct decline string ([f7bce65](https://github.com/dargmuesli/nuxt-cookie-control/commit/f7bce65d90faf7df73cd332843a30dc6459131a1))
* **module:** remove unused Nuxt 2 code ([bd7b234](https://github.com/dargmuesli/nuxt-cookie-control/commit/bd7b234e28037b5f02293074a45b6d53434f9125))


* feat!: rework control persistence ([7631391](https://github.com/dargmuesli/nuxt-cookie-control/commit/7631391b8c06dc7bff897aa76814a02a27d5d74f))
* feat(plugin)!: do not initialize cookies ([2d85581](https://github.com/dargmuesli/nuxt-cookie-control/commit/2d85581b3ad4b22ab52257872e046cf9d606a6ef))


### BREAKING CHANGES

* control persistence is reworked completely, see changes below
- change own cookie names from `(cookie_control_consent, cookie_control_enabled_cookies)` to `(cookie_control_is_consent_given, cookie_control_cookies_enabled_ids)`
- remove methods `useAcceptNecessary`, `acceptNecessary`, `useSetConsent`, `getCookieControlConsent`, `clearCookies`, `setHead`, `setConsent`, `setCookies`
- state properties `cookiesEnabled`, `cookiesEnabledIds` and `isConsentGiven` can be undefined
- include required cookies in enabled cookie list

feat:
- add ability to customize module's own cookie names and expiry
- add method `getCookieIds`

fix:
- correct display of unsaved changes hint
- properly initialize state by reading from cookies
* no cookie is being saved until a user allows cookies to be saved. You now need to check for existence of cookie control's own cookies.

# [3.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.4...3.0.0-beta.1) (2023-01-13)


* feat!: remove page reload ([9b85dd9](https://github.com/dargmuesli/nuxt-cookie-control/commit/9b85dd985ef6117847e68ee109b237739682b85a))


### BREAKING CHANGES

* decide if you need a page reload on cookie configuration change yourself instead! Simply `watch` enabled cookies for changes you wish a page reload for and execute it in your client's code instead of having page reloads forced upon you.

## [2.2.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.3...2.2.4) (2023-01-06)


### Bug Fixes

* **cookie-control:** make color setter toggle more precise ([0477ae8](https://github.com/dargmuesli/nuxt-cookie-control/commit/0477ae8ffbbe5f02ace6ced5e9a51b867cacdefa))

## [2.2.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.2...2.2.3) (2023-01-06)


### Bug Fixes

* **composables:** set type explicitly ([adfc31e](https://github.com/dargmuesli/nuxt-cookie-control/commit/adfc31eb560e28882c0076ad7a535217660711bf))

## [2.2.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.1...2.2.2) (2022-12-28)


### Bug Fixes

* **release:** schedule release ([4a3a3e4](https://github.com/dargmuesli/nuxt-cookie-control/commit/4a3a3e4621322afef36a53faec40570afdb54b67))

## [2.2.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.2.0...2.2.1) (2022-12-14)


### Bug Fixes

* **component:** make stream function parameter of explicit type ([34e868a](https://github.com/dargmuesli/nuxt-cookie-control/commit/34e868ac9fc25bd689ded6c0292b0376552ef741))

# [2.2.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.1.0...2.2.0) (2022-12-14)


### Bug Fixes

* **accept-necessary:** correct setter ([f0881a7](https://github.com/dargmuesli/nuxt-cookie-control/commit/f0881a7d96ace84e37c8ef40a01366d1522581a6)), closes [#13](https://github.com/dargmuesli/nuxt-cookie-control/issues/13)


### Features

* improve modal ux ([b45b9dd](https://github.com/dargmuesli/nuxt-cookie-control/commit/b45b9dd184ec81b75b729326132b14506c1a4f51)), closes [#11](https://github.com/dargmuesli/nuxt-cookie-control/issues/11) [#12](https://github.com/dargmuesli/nuxt-cookie-control/issues/12)

# [2.1.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.2...2.1.0) (2022-12-14)


### Bug Fixes

* **de:** correct necessary translation ([c6a200a](https://github.com/dargmuesli/nuxt-cookie-control/commit/c6a200a720c13247b96a9994350f556cdac0d641))


### Features

* **cookie-control:** reorder banner buttons ([130f63a](https://github.com/dargmuesli/nuxt-cookie-control/commit/130f63af7ea29c90bc0f9f817a8f05589692929c))

## [2.0.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.1...2.0.2) (2022-12-10)


### Bug Fixes

* **deps:** switch to @sindresorhus/slugify ([99b7dbf](https://github.com/dargmuesli/nuxt-cookie-control/commit/99b7dbfcb47defce2d56f30b96a17f06122cef66))

## [2.0.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0...2.0.1) (2022-12-09)


### Bug Fixes

* trigger ci ([6a577a9](https://github.com/dargmuesli/nuxt-cookie-control/commit/6a577a98d09d2591a9a3866188e45041d4717b24))

# [2.0.0](https://github.com/dargmuesli/nuxt-cookie-control/compare/1.9.9...2.0.0) (2022-12-09)


### Bug Fixes

* **component:** extract external dependencies ([31c6945](https://github.com/dargmuesli/nuxt-cookie-control/commit/31c6945b1b53dd638d5050893aa949d08f6fddb4))
* **components:** add missing imports ([aa88808](https://github.com/dargmuesli/nuxt-cookie-control/commit/aa888087086baa7c44298f7d25ddbb073d82893e))
* **components:** add specific types on stream functions ([0fccd65](https://github.com/dargmuesli/nuxt-cookie-control/commit/0fccd65814679892ed85bba86e65ede337d8f85c))
* **components:** correct properties ([ef752ea](https://github.com/dargmuesli/nuxt-cookie-control/commit/ef752ead79150597bac0fba843d86009f3527f80))
* **components:** include typing ([443bda0](https://github.com/dargmuesli/nuxt-cookie-control/commit/443bda0c51fdc0e9abb1c83a33830467f4d27dcb))
* **components:** migrate to script setup ([d7f3b3e](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7f3b3e7ca9d3b30a3c97af2e3ed726297b0f298))
* correct composables ([22faf97](https://github.com/dargmuesli/nuxt-cookie-control/commit/22faf97f2041faaebaecc261d07a87fab89d9511))
* correct typing ([79322a3](https://github.com/dargmuesli/nuxt-cookie-control/commit/79322a38431b23451c305ec960342458b2e13c14))
* correct typing ([bde33f4](https://github.com/dargmuesli/nuxt-cookie-control/commit/bde33f4282d5691cf6be202eeaddc1395047e1bb))
* **eslint:** set end of line to auto ([17890db](https://github.com/dargmuesli/nuxt-cookie-control/commit/17890dbc2f648e49465e26b264337d520d91fe14))
* **git:** ignore output ([a1fa4c3](https://github.com/dargmuesli/nuxt-cookie-control/commit/a1fa4c356e68541ef9872b2ddd42ad147d9512e7))
* **lint-stages:** only lint staged files ([d392cdd](https://github.com/dargmuesli/nuxt-cookie-control/commit/d392cdddc7d4f8afee463352b655307acdc3275f))
* **locale:** correct imports ([71c5eab](https://github.com/dargmuesli/nuxt-cookie-control/commit/71c5eab0a80f7bf9b8e9329d5a4ba4046bb85789))
* **methods:** fallback to default language ([6655207](https://github.com/dargmuesli/nuxt-cookie-control/commit/6655207afebf4e6533902795a2f19f34f0f5c1b9))
* **module:** resolve paths correctly ([b25832c](https://github.com/dargmuesli/nuxt-cookie-control/commit/b25832c53ead00059aedf88fa3b7c0de48f9ec73))
* **package:** add release configuration ([68c944a](https://github.com/dargmuesli/nuxt-cookie-control/commit/68c944ac6c922b95e5bdf848e63e28333dd783d5))
* **package:** correct files ([759c520](https://github.com/dargmuesli/nuxt-cookie-control/commit/759c5205b28ba9fc77370770a0d495a2a6138b0d))
* **package:** correct postinstall hook ([17038d7](https://github.com/dargmuesli/nuxt-cookie-control/commit/17038d7ce6dfff65941fe6bdbffe35317de2bc45))
* **package:** correct scripts ([43d2679](https://github.com/dargmuesli/nuxt-cookie-control/commit/43d2679fbcf128bb644684937882a1d9f1a2a215))
* **package:** correct typecheck command ([3e2fc33](https://github.com/dargmuesli/nuxt-cookie-control/commit/3e2fc33b74c8d02ca5ee0bf19cc848f2ea7b4a89))
* **package:** improve script names ([0d61201](https://github.com/dargmuesli/nuxt-cookie-control/commit/0d6120142ff6645ea073a03e9b969e7d15a4d9df))
* **package:** remove peer dependencies ([7c0efed](https://github.com/dargmuesli/nuxt-cookie-control/commit/7c0efed1e4036b83d0e8ac5aa6755e61900ecb4e))
* **package:** remove release-it ([204394f](https://github.com/dargmuesli/nuxt-cookie-control/commit/204394f92b489c6e3e30b1eef10c34da21bae787))
* **package:** use npm in prepack ([fe73557](https://github.com/dargmuesli/nuxt-cookie-control/commit/fe7355703a094dd0414205a981ab8e3ef816233a))
* **playground:** readd lost nuxt config ([a9dddf8](https://github.com/dargmuesli/nuxt-cookie-control/commit/a9dddf8353c42914680fac2b4e61005fa4482656))
* **runtime:** add imports ([5f5d7c8](https://github.com/dargmuesli/nuxt-cookie-control/commit/5f5d7c85d96f7e5a6175f6b07efda1df287c11c1))
* **src:** add missing tsconfig ([c0a0cd6](https://github.com/dargmuesli/nuxt-cookie-control/commit/c0a0cd651782d0d480e7997878d3562e54d2d2db))


### Features

* add Arabic and Dutch translations ([c0c0422](https://github.com/dargmuesli/nuxt-cookie-control/commit/c0c042279fe60b52f34fe31c6e157ffe0d8c720f))
* begin nuxt 3 migration ([64c997d](https://github.com/dargmuesli/nuxt-cookie-control/commit/64c997d5e7294a066c58036a111034c87621d942))
* continue migration ([a07b462](https://github.com/dargmuesli/nuxt-cookie-control/commit/a07b462f34f0c40da3e4501e5ee178a8f9edf47b))
* continue nuxt 3 migration ([3ace873](https://github.com/dargmuesli/nuxt-cookie-control/commit/3ace873a6566a3a1f06d57794f1bca97a8e066e9))
* **deps:** make peer dependencies optional ([355fd43](https://github.com/dargmuesli/nuxt-cookie-control/commit/355fd439da0630fcda1d75349bdf243cea8732f6))
* finish nuxt 3 migration ([ccc55a7](https://github.com/dargmuesli/nuxt-cookie-control/commit/ccc55a76d7fa2443fbb9cfbe41054751b224f56d))
* import composable ([a07f344](https://github.com/dargmuesli/nuxt-cookie-control/commit/a07f344fdbe6eb9c06c7c267a86912d6688faedd))
* improve typing ([1c982c9](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c982c9f4a95cda91c2be5e89a0ad1b8cf679eb2))
* **playground:** add cookie iframe component ([33f3624](https://github.com/dargmuesli/nuxt-cookie-control/commit/33f3624ee77a07ed1d2193b2ab2cb9d672e18bcc))
* **playground:** add module configuration ([8140d81](https://github.com/dargmuesli/nuxt-cookie-control/commit/8140d8152d68b45edb2939d8934ecc052678af15))
* **plugin:** add nuxt context to accepted / declined calls ([9ac2fd0](https://github.com/dargmuesli/nuxt-cookie-control/commit/9ac2fd03feeae6ec0f316dfafd920b386ca7d9a2))
* **postinstall:** remove outdated link ([0f66469](https://github.com/dargmuesli/nuxt-cookie-control/commit/0f664694f810332db1a7610cbb76917ef83732ef))
* remove `globalname` ([f2d2178](https://github.com/dargmuesli/nuxt-cookie-control/commit/f2d2178f396225096661ed9fe64c9e716bbcc0da))


### BREAKING CHANGES

* `globalname` is not available anymore.

# [2.0.0-beta.7](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.6...2.0.0-beta.7) (2022-12-09)


### Bug Fixes

* **component:** extract external dependencies ([31c6945](https://github.com/dargmuesli/nuxt-cookie-control/commit/31c6945b1b53dd638d5050893aa949d08f6fddb4))
* **components:** add specific types on stream functions ([0fccd65](https://github.com/dargmuesli/nuxt-cookie-control/commit/0fccd65814679892ed85bba86e65ede337d8f85c))
* **package:** remove peer dependencies ([7c0efed](https://github.com/dargmuesli/nuxt-cookie-control/commit/7c0efed1e4036b83d0e8ac5aa6755e61900ecb4e))

# [2.0.0-beta.6](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.5...2.0.0-beta.6) (2022-12-08)


### Bug Fixes

* **methods:** fallback to default language ([6655207](https://github.com/dargmuesli/nuxt-cookie-control/commit/6655207afebf4e6533902795a2f19f34f0f5c1b9))

# [2.0.0-beta.5](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.4...2.0.0-beta.5) (2022-12-08)


### Bug Fixes

* **runtime:** add imports ([5f5d7c8](https://github.com/dargmuesli/nuxt-cookie-control/commit/5f5d7c85d96f7e5a6175f6b07efda1df287c11c1))

# [2.0.0-beta.4](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.3...2.0.0-beta.4) (2022-12-08)


### Bug Fixes

* **module:** resolve paths correctly ([b25832c](https://github.com/dargmuesli/nuxt-cookie-control/commit/b25832c53ead00059aedf88fa3b7c0de48f9ec73))
* **package:** correct scripts ([43d2679](https://github.com/dargmuesli/nuxt-cookie-control/commit/43d2679fbcf128bb644684937882a1d9f1a2a215))
* **playground:** readd lost nuxt config ([a9dddf8](https://github.com/dargmuesli/nuxt-cookie-control/commit/a9dddf8353c42914680fac2b4e61005fa4482656))

# [2.0.0-beta.3](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.2...2.0.0-beta.3) (2022-12-08)


### Bug Fixes

* **package:** correct postinstall hook ([17038d7](https://github.com/dargmuesli/nuxt-cookie-control/commit/17038d7ce6dfff65941fe6bdbffe35317de2bc45))

# [2.0.0-beta.2](https://github.com/dargmuesli/nuxt-cookie-control/compare/2.0.0-beta.1...2.0.0-beta.2) (2022-12-08)


### Bug Fixes

* **package:** remove release-it ([204394f](https://github.com/dargmuesli/nuxt-cookie-control/commit/204394f92b489c6e3e30b1eef10c34da21bae787))

# [2.0.0-beta.1](https://github.com/dargmuesli/nuxt-cookie-control/compare/1.9.9...2.0.0-beta.1) (2022-12-08)


### Bug Fixes

* **components:** add missing imports ([aa88808](https://github.com/dargmuesli/nuxt-cookie-control/commit/aa888087086baa7c44298f7d25ddbb073d82893e))
* **components:** correct properties ([ef752ea](https://github.com/dargmuesli/nuxt-cookie-control/commit/ef752ead79150597bac0fba843d86009f3527f80))
* **components:** include typing ([443bda0](https://github.com/dargmuesli/nuxt-cookie-control/commit/443bda0c51fdc0e9abb1c83a33830467f4d27dcb))
* **components:** migrate to script setup ([d7f3b3e](https://github.com/dargmuesli/nuxt-cookie-control/commit/d7f3b3e7ca9d3b30a3c97af2e3ed726297b0f298))
* correct composables ([22faf97](https://github.com/dargmuesli/nuxt-cookie-control/commit/22faf97f2041faaebaecc261d07a87fab89d9511))
* correct typing ([79322a3](https://github.com/dargmuesli/nuxt-cookie-control/commit/79322a38431b23451c305ec960342458b2e13c14))
* correct typing ([bde33f4](https://github.com/dargmuesli/nuxt-cookie-control/commit/bde33f4282d5691cf6be202eeaddc1395047e1bb))
* **eslint:** set end of line to auto ([17890db](https://github.com/dargmuesli/nuxt-cookie-control/commit/17890dbc2f648e49465e26b264337d520d91fe14))
* **git:** ignore output ([a1fa4c3](https://github.com/dargmuesli/nuxt-cookie-control/commit/a1fa4c356e68541ef9872b2ddd42ad147d9512e7))
* **lint-stages:** only lint staged files ([d392cdd](https://github.com/dargmuesli/nuxt-cookie-control/commit/d392cdddc7d4f8afee463352b655307acdc3275f))
* **locale:** correct imports ([71c5eab](https://github.com/dargmuesli/nuxt-cookie-control/commit/71c5eab0a80f7bf9b8e9329d5a4ba4046bb85789))
* **package:** add release configuration ([68c944a](https://github.com/dargmuesli/nuxt-cookie-control/commit/68c944ac6c922b95e5bdf848e63e28333dd783d5))
* **package:** correct files ([759c520](https://github.com/dargmuesli/nuxt-cookie-control/commit/759c5205b28ba9fc77370770a0d495a2a6138b0d))
* **package:** correct typecheck command ([3e2fc33](https://github.com/dargmuesli/nuxt-cookie-control/commit/3e2fc33b74c8d02ca5ee0bf19cc848f2ea7b4a89))
* **package:** improve script names ([0d61201](https://github.com/dargmuesli/nuxt-cookie-control/commit/0d6120142ff6645ea073a03e9b969e7d15a4d9df))
* **package:** use npm in prepack ([fe73557](https://github.com/dargmuesli/nuxt-cookie-control/commit/fe7355703a094dd0414205a981ab8e3ef816233a))
* **src:** add missing tsconfig ([c0a0cd6](https://github.com/dargmuesli/nuxt-cookie-control/commit/c0a0cd651782d0d480e7997878d3562e54d2d2db))


### Features

* add Arabic and Dutch translations ([c0c0422](https://github.com/dargmuesli/nuxt-cookie-control/commit/c0c042279fe60b52f34fe31c6e157ffe0d8c720f))
* begin nuxt 3 migration ([64c997d](https://github.com/dargmuesli/nuxt-cookie-control/commit/64c997d5e7294a066c58036a111034c87621d942))
* continue migration ([a07b462](https://github.com/dargmuesli/nuxt-cookie-control/commit/a07b462f34f0c40da3e4501e5ee178a8f9edf47b))
* continue nuxt 3 migration ([3ace873](https://github.com/dargmuesli/nuxt-cookie-control/commit/3ace873a6566a3a1f06d57794f1bca97a8e066e9))
* **deps:** make peer dependencies optional ([355fd43](https://github.com/dargmuesli/nuxt-cookie-control/commit/355fd439da0630fcda1d75349bdf243cea8732f6))
* finish nuxt 3 migration ([ccc55a7](https://github.com/dargmuesli/nuxt-cookie-control/commit/ccc55a76d7fa2443fbb9cfbe41054751b224f56d))
* import composable ([a07f344](https://github.com/dargmuesli/nuxt-cookie-control/commit/a07f344fdbe6eb9c06c7c267a86912d6688faedd))
* improve typing ([1c982c9](https://github.com/dargmuesli/nuxt-cookie-control/commit/1c982c9f4a95cda91c2be5e89a0ad1b8cf679eb2))
* **playground:** add cookie iframe component ([33f3624](https://github.com/dargmuesli/nuxt-cookie-control/commit/33f3624ee77a07ed1d2193b2ab2cb9d672e18bcc))
* **playground:** add module configuration ([8140d81](https://github.com/dargmuesli/nuxt-cookie-control/commit/8140d8152d68b45edb2939d8934ecc052678af15))
* **plugin:** add nuxt context to accepted / declined calls ([9ac2fd0](https://github.com/dargmuesli/nuxt-cookie-control/commit/9ac2fd03feeae6ec0f316dfafd920b386ca7d9a2))
* **postinstall:** remove outdated link ([0f66469](https://github.com/dargmuesli/nuxt-cookie-control/commit/0f664694f810332db1a7610cbb76917ef83732ef))
* remove `globalname` ([f2d2178](https://github.com/dargmuesli/nuxt-cookie-control/commit/f2d2178f396225096661ed9fe64c9e716bbcc0da))


### BREAKING CHANGES

* `globalname` is not available anymore.
