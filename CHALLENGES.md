# Data Engineering Lab · лабораторні спринти

Це основна практична частина [програми](PROGRAM.md). Короткі вправи в Gym готують окремі рухи; тут ти збираєш цілісні артефакти.

## Правила роботи

- Не шукай “правильний стек”. Спочатку зафіксуй grain, invariants і failure modes.
- Рішення має запускатися повторно й залишати докази перевірки.
- Дані синтетичні; жодне завдання не відтворює тест конкретної компанії.
- `Core` обов’язковий. `Stretch` виконуй після проходження exit gate.

Для кожного спринту створи evidence bundle:

```text
work/stage-XX/
├── README.md          # рішення, припущення, trade-offs
├── src/               # SQL / Python / configs
├── tests/             # автоматичні checks
├── evidence/          # run output, query plan, metrics, screenshots
└── decision-log.md    # що обрала і чому
```

## Definition of done

- Команда запуску описана й працює з clean environment.
- Є happy path, dirty-data/failure case і повторний запуск.
- Очікувані invariants перевіряються кодом, не лише очима.
- README пояснює grain, ownership, known limits і recovery.
- Є короткий усний захист: `problem → design → evidence → trade-off`.

---

## Stage 01 · FOUNDATION · Події без ілюзій

### Контекст

Ти отримала `events.csv` із полями `event_id`, `event_ts`, `received_at`, `user_id`, `session_id`, `event_name`, `amount`, `currency`. У файлі є дублікати, порожні ключі, late arrivals, змішані валюти та невалідні timestamps.

### Core mission

1. Створи data contract: grain, primary key candidate, nullable fields, allowed values, timezone.
2. Напиши профайлер на Python без прив’язки до notebook state.
3. SQL-запитами побудуй:
   - кількість подій і користувачів за днем;
   - останню подію кожного користувача;
   - running count у межах session;
   - quarantine view для broken rows.
4. Для кожного JOIN до довідника валют передбач очікувану cardinality.

### Break it

- Додай duplicate `event_id` із новішим `received_at`.
- Додай подію наступного дня, яка приїхала із запізненням.
- Додай валюту без mapping.

### Acceptance

- Dedupe rule детермінований і пояснений.
- `ROW_NUMBER()` скидається на правильній partition.
- Профайлер завершується non-zero exit code при порушенні blocking invariant.
- Quarantine містить reason code, а не просто “bad row”.

### Усний захист

Чому `event_ts` і `received_at` не взаємозамінні? Коли `PARTITION BY` потрібен, а коли він змінить сенс метрики?

**Stretch:** додай property-based test для timestamps і query-plan note для найбільшого запиту.

---

## Stage 02 · TRANSFORM · Надійний файловий ingest

### Контекст

Щодня приходять JSONL-файли замовлень. Схема еволюціонує, частина рядків пошкоджена, повторна доставка файлу можлива.

### Core mission

Побудуй CLI:

```bash
python -m src.ingest --input data/inbox --output data/published --run-id demo-001
```

Pipeline має виконати `discover → parse → validate → transform → stage → publish → report`.

### Обов’язкові рішення

- Typed model або явна schema validation.
- Stable business key і dedupe policy.
- Atomic publish: читач не бачить half-written dataset.
- Reject stream із source file, row number і reason.
- Structured logs із `run_id`, counts і duration.
- Unit tests для pure transforms; integration test для rerun.

### Break it

- Процес падає після stage, але до publish.
- Один файл надходить двічі.
- Поле `discount` з’являється лише в новому batch.

### Acceptance

- Rerun не збільшує кількість валідних business keys.
- Partial run можна відновити або безпечно перезапустити.
- Schema change має explicit policy: accept, quarantine або fail.
- Report reconcile-ить `input = accepted + rejected`.

**Stretch:** streaming parser для великого файла та benchmark memory/time.

---

## Stage 03 · MODEL · Mart, якому можна довіряти

### Контекст

Є customers, orders, order_items, payments і product history. Потрібні метрики revenue, paid orders, refund rate та active customers.

### Core mission

1. Напиши grain statement для кожної fact/dimension.
2. Намалюй star schema й познач keys, SCD policy, late-arriving dimensions.
3. Реалізуй staging і marts у SQL/dbt-style layout.
4. Створи metric contract: formula, filters, timezone, currency, owner, freshness.
5. Додай tests: uniqueness, not-null, relationships, accepted values, reconciliation.

### Break it

- Один order має дві payment attempts і один refund.
- Customer змінює segment заднім числом.
- Product mapping відсутній під час першого load.

### Acceptance

- JOIN order_items/payments не множить revenue.
- Current і historical attributes розрізняються свідомо.
- Source totals reconcile-яться з mart у визначених межах.
- Metric contract дозволяє іншій людині відтворити число.

### Усний захист

Що є fact, що є event, де потрібен SCD2 і чому “один рядок на customer” недостатньо як опис таблиці?

**Stretch:** snapshot test і migration note для зміни grain.

---

## Stage 04 · PIPELINE · Incremental без дублів

### Контекст

Nightly pipeline переносить orders у lake і mart. Джерело дозволяє updates, late arrivals та backfill за довільний період.

### Core mission

Спроєктуй і реалізуй executable slice:

```text
wait source → extract delta → validate → stage → merge → reconcile → publish → commit watermark
```

### Обов’язкові рішення

- State/watermark зберігається поза кодом.
- Watermark commit відбувається лише після successful publish.
- Merge key і update rule задокументовані.
- Backfill параметризований і не конфліктує з daily run.
- Retries мають bounded policy; alerts мають owner/action.

### Failure drill

Примусово зупини run:

1. після extract;
2. після merge;
3. перед watermark commit.

Для кожного випадку зафіксуй expected state і recovery command.

### Acceptance

- Після recovery counts і checksums збігаються з clean run.
- Повторний batch не створює дублів.
- Backfill не пересуває daily watermark неконтрольовано.
- Runbook містить decision tree, а не лише список команд.

**Stretch:** concurrency lock і partition-level atomic swap.

---

## Stage 05 · OPERATE · Green job, broken data

### Контекст

Оркестратор показує success, але dashboard втратив 35% подій. Інфраструктура жива; дані неправильні.

### Core mission

1. Визнач SLI для freshness, completeness, validity і reconciliation.
2. Запропонуй SLO та error budget для critical і non-critical datasets.
3. Створи data observability checks і routing policy.
4. Побудуй lineage map `source → pipeline → tables → consumers`.
5. Проведи incident drill і напиши blameless postmortem.

### Injected failures

- source volume drop;
- schema drift без syntax error;
- timezone shift;
- duplicate replay;
- stale dimension.

### Acceptance

- Alert містить symptom, affected dataset, owner і першу дію.
- Не кожен anomaly стає page; severity пояснена impact-ом.
- Postmortem відділяє trigger, contributing factors і root cause.
- Follow-ups мають owner, priority і verification plan.

**Stretch:** cost anomaly SLI і canary dataset.

---

## Stage 06 · SYSTEM · Capstone з вертикальним slice

Обери один нейтральний домен:

- marketplace orders;
- content engagement;
- device telemetry;
- subscription payments;
- product events.

### Requirements pack

- 3 джерела з різною delivery semantics;
- batch і near-real-time consumer;
- PII або sensitive field;
- backfill requirement;
- один dashboard/ML/API consumer;
- cost або latency constraint.

### Deliverables

1. Context і data-flow diagrams.
2. Contracts і ownership matrix.
3. Working vertical slice від source до consumer-ready table.
4. DQ/observability і failure drill.
5. ADR для двох важливих trade-offs.
6. Capacity/cost estimate з припущеннями.

### Acceptance

- Diagram і code описують ту саму систему.
- Є replay/backfill strategy й schema-evolution policy.
- Security/privacy не зводиться до слова “encrypt”.
- Мінімум один design choice підтверджено вимірюванням.

---

## Stage 07 · DEFEND · Інженерний захист

### Формат 30 хвилин

- `0–5`: уточнення requirements і non-goals.
- `5–12`: data model та contracts.
- `12–20`: pipeline, state, failure/recovery.
- `20–25`: observability, privacy, cost.
- `25–30`: risks, alternatives, next step.

### Review round

Візьми альтернативний дизайн і знайди:

- невизначений grain;
- hidden many-to-many;
- unsafe rerun;
- blind spot в observability;
- migration risk;
- unverifiable claim.

Фінальний доказ готовності — portfolio README, де кожне сильне твердження має посилання на test, query result, benchmark або incident evidence.

---

## Progress board

| Stage | Artifact | Failure drill | Exit gate | Score /10 |
|---|---|---|---|---:|
| 01 Foundation | ☐ | ☐ | ☐ |  |
| 02 Transform | ☐ | ☐ | ☐ |  |
| 03 Model | ☐ | ☐ | ☐ |  |
| 04 Pipeline | ☐ | ☐ | ☐ |  |
| 05 Operate | ☐ | ☐ | ☐ |  |
| 06 System | ☐ | ☐ | ☐ |  |
| 07 Defend | ☐ | ☐ | ☐ |  |

Оцінювання — за rubric у [PROGRAM.md](PROGRAM.md). Краще один завершений спринт з evidence, ніж десять випадкових snippets.
