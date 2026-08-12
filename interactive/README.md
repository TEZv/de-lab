# DE Lab · Interactive Gym

Короткі drills і simulations для програми [Data Engineering Lab](../PROGRAM.md).

Home показує один маршрут із семи capability stages. Кожна stage містить summary, artifact, exit gate та прямі переходи до відповідних блоків. Career picker і зовнішні ресурси винесені в нижній довідковий розділ і не конкурують із програмою.

## Місце Gym у навчанні

```text
PROGRAM.md → короткий Gym drill → CHALLENGES build task → failure drill → exit gate
```

Gym не замінює лабораторні спринти. `multiple_choice`, `drag/match` і fill-blanks — розминка; завершення етапу визначається артефактом у `CHALLENGES.md`.

## Local run

```bash
cd interactive
python -m http.server 8770
# http://127.0.0.1:8770/
```

## Content audit

```bash
node tooling/audit-curriculum.mjs
```

Audit перевіряє JSON, унікальність IDs, UA/EN parity, applied tasks і employer fingerprints.

## Content policy

- Synthetic, vendor-neutral system contexts.
- No employer names, leaked tests or vacancy-specific wording.
- Every block must include an applied or failure-oriented move.
- Domain simulations test transfer of engineering primitives.

Live: https://de-lab-interview-gym.web.app
