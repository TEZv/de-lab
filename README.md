# Data Engineering Lab

**[Play Relay](https://de-lab-interview-gym.web.app/relay/?track=de)** · 50 data missions and 50 cloud missions in English, Ukrainian and French. Switch tracks in the game to keep one local save. See the [simulator guide](relay/README.md) for scoring, persistence, supported syntax and development.

A hands-on learning environment for moving from SQL and Python foundations to designing, building, and operating data systems.

The curriculum follows a capability path rather than targeting one specific job opening:

```text
Foundation → Transform → Model → Pipeline → Operate → System → Defend
```

## Start here

1. Open **[PROGRAM.md](PROGRAM.md)** for the canonical learning order.
2. Choose your current stage and complete its sprint in **[CHALLENGES.md](CHALLENGES.md)**.
3. Use the [interactive gym](interactive/README.md) for short drills before build and failure tasks.
4. Move on after producing the artifact, completing the failure drill, and passing the exit gate.

## Learning areas

| Area | Purpose |
|---|---|
| [PROGRAM.md](PROGRAM.md) | Learning path, artifacts, and exit gates |
| [CHALLENGES.md](CHALLENGES.md) | Main hands-on project sprints |
| [interactive/](interactive/README.md) | Short drills, simulations, and progress |
| [sql/](sql/README.md) | Database schema, seed data, and SQL workspace |
| [python/](python/README.md) | ETL and Python workspace with tests |
| [dbt/](dbt/README.md) | Transformation and modeling |
| [bigquery/](bigquery/README.md) | Partitioning, cost, and backfill |
| [portfolio/](portfolio/README.md) | Final system case study |

`CAREER-LEVELS.md`, `SPOT-CHECK.md`, and `interview-sprint/` are reference materials. They are not alternative curricula.

## Run locally

```bash
git clone https://github.com/TEZv/de-lab.git
cd de-lab
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r python/requirements.txt
```

Initialize the SQL workspace:

```bash
python sql/init_db.py
```

Start the interactive gym:

```bash
cd interactive
python -m http.server 8770
# Open http://127.0.0.1:8770/
```

[Open the live gym](https://de-lab-interview-gym.web.app)

## Content principles

- Each stage includes a build task, a failure task, and evidence of completion.
- State the grain, contracts, invariants, and ownership explicitly.
- Frame problems in a vendor-neutral way.
- Do not include employer tests or identifying details.
- Multiple-choice, drag-and-drop, and matching activities are warm-ups.
- Finish each stage with a reproducible artifact and an explanation of trade-offs.

## Related learning

[DevOps Lab](https://github.com/TEZv/devops-lab) covers Linux, CI/CD, containers, infrastructure as code, Kubernetes, and reliability.

## License

MIT.
