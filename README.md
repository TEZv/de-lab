# Data Engineering Lab

Практичне середовище для переходу від SQL/Python foundations до проєктування, побудови та експлуатації data systems.

Це не збірка задач під конкретну вакансію. Навчання організоване як послідовність capabilities:

```text
Foundation → Transform → Model → Pipeline → Operate → System → Defend
```

## З чого почати

1. Відкрий **[PROGRAM.md](PROGRAM.md)** — єдиний канон порядку навчання.
2. Обери поточний етап і виконай відповідний sprint у **[CHALLENGES.md](CHALLENGES.md)**.
3. Використовуй **[interactive](interactive/README.md)** для коротких drills перед build/failure tasks.
4. Переходь далі лише після artifact + failure drill + exit gate.

## Learning surfaces

| Surface | Для чого |
|---|---|
| [PROGRAM.md](PROGRAM.md) | логічний маршрут, artifacts і gates |
| [CHALLENGES.md](CHALLENGES.md) | основні лабораторні спринти |
| [interactive/](interactive/README.md) | короткі drills, simulations, progress |
| [sql/](sql/README.md) | schema/seed і SQL workspace |
| [python/](python/README.md) | ETL/Python workspace і tests |
| [dbt/](dbt/README.md) | transformation/modeling layer |
| [bigquery/](bigquery/README.md) | partitioning, cost і backfill notes |
| [portfolio/](portfolio/README.md) | оформлення фінального system case |

`CAREER-LEVELS.md`, `SPOT-CHECK.md` та `interview-sprint/` — довідковий архів, не альтернативна програма.

## Local setup

```bash
git clone https://github.com/TEZv/de-lab.git
cd de-lab
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r python/requirements.txt
```

Ініціалізація SQL workspace:

```bash
python sql/init_db.py
```

Запуск Gym:

```bash
cd interactive
python -m http.server 8770
# http://127.0.0.1:8770/
```

Live Gym: https://de-lab-interview-gym.web.app

## Content standard

- build task + failure task + evidence of completion;
- явні grain, contracts, invariants і ownership;
- vendor-neutral problem framing;
- жодних leaked employer tests або employer fingerprints;
- multiple choice/drag/match — лише розминка;
- фінал етапу — відтворюваний артефакт і захист trade-offs.

## Related lab

[DevOps Lab](https://github.com/TEZv/devops-lab) продовжує operational частину: Linux, CI/CD, containers, IaC, Kubernetes і reliability.

## License

MIT.
