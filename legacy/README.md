# Legacy package `foundryvtt-aumyr-it`

Until 2026 the module was published as `foundryvtt-aumyr-it` (Italian only, D&D 5e, Foundry 12–13).
It has been replaced by **`aumyr`**, built from `src/module.json` into `dist/`.

Existing installs of the old package look for updates at
`https://raw.githubusercontent.com/bertolinimarco/foundryvtt-aumyr-setting/main/module.json`,
so **the `module.json` at the root of the repository must stay the legacy manifest**: if it had the
`aumyr` id, Foundry would refuse the update and those users would never see the notice.

Version 1.1.0 is the last one: the v1 contents unchanged (compendiums in `src/legacy`, images in
`legacy/assets`) plus `legacy/notice.js`, which tells the GM to install "Aumyr".

- Build: `npm run build:legacy` → `dist-legacy/`
- Release: tag `legacy-v1.1.0` (GitHub Action `release-legacy.yml`), published on foundryvtt.com
  with the `FOUNDRY_LEGACY_RELEASE_TOKEN` secret.

Nothing else should change here.
