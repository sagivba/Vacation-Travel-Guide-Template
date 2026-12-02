# Quartz build model

הטמפלייט משתמש ב־Quartz `v4.5.0` כ־runtime pinned ולא שומר עותק מלא של Quartz בתוך ה־repository.

בזמן build:

1. `scripts/prepare-quartz.*` מוריד את `jackyzha0/quartz` בגרסה `v4.5.0` אל `.quartz-runtime/`.
2. קבצי `quartz-overrides/` מועתקים מעל ה־runtime.
3. ה־Vault שבשורש מועתק זמנית ל־`.quartz-runtime/content/`.
4. `00-Index/Home.md` משמש גם כ־`content/index.md`.
5. Quartz בונה את האתר אל `.quartz-runtime/public/`.

`.quartz-runtime/` נמצא ב־`.gitignore`; הוא אינו מקור אמת ואפשר למחוק אותו בכל עת.

## Build מקומי

Linux / WSL / macOS:

```bash
bash scripts/build-site.sh
bash scripts/serve-site.sh
```

PowerShell:

```powershell
.\scripts\build-site.ps1
.\scripts\serve-site.ps1
```

דרישות: Git, Node.js 24 LTS (גרסת CI ובדיקות ב־`.node-version`), npm 9.3.1+.


Permanent version pin: `QUARTZ_VERSION`. `QUARTZ_VERSION` in the environment can override it for one validation run.
