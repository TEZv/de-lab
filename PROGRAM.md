# Data Engineering Lab · програма

Це маршрут навичок, а не календар і не підготовка під одну вакансію. Проходь етапи послідовно; швидкість обирай сама.

**Канон:** `PROGRAM.md` визначає порядок, `CHALLENGES.md` містить лабораторні спринти, `interactive/` дає короткі drills і симуляції.

## Як влаштоване навчання

Кожен етап має чотири рухи:

1. **Розібрати:** сформулювати grain, контракт, обмеження й критерії готовності.
2. **Зібрати:** створити робочий SQL/Python/data artifact.
3. **Зламати:** перевірити dirty data, rerun, late arrival, schema drift або scale.
4. **Захистити:** пояснити рішення, trade-offs, failure modes і спосіб валідації.

Етап завершено не тоді, коли прочитана теорія, а коли існує перевірений артефакт і пройдений exit gate.

---

## 01 · FOUNDATION · Мислити таблицями

**Навички:** SQL execution order, JOIN, aggregation, CTE, window functions, grain, Python data structures, читання CSV/JSON.

**Gym:** `03a-python-from-zero` → `02-sql-interview-10` → `01-window-functions`

**Лабораторний спринт:** дослідити сирий набір подій, описати grain, знайти дублікати, побудувати customer-level summary та автоматизувати профілювання.

**Артефакт:** query pack + `profile_data.py` + короткий data note.

**Exit gate:** без підказки пояснити різницю між `GROUP BY` і `PARTITION BY`, передбачити cardinality JOIN та показати перевірку дублів.

## 02 · TRANSFORM · Перетворювати й перевіряти

**Навички:** функції, iterators, typing, exceptions, logging, pytest, contracts, deterministic transforms, idempotency.

**Gym:** `03-python-interview-10` → `11-interview-skills-universal`

**Лабораторний спринт:** перетворити raw-файли у typed dataset, відокремити rejected rows, додати tests і зробити повторний запуск безпечним.

**Артефакт:** CLI-transform + tests + reject report + run metadata.

**Exit gate:** той самий input дає той самий output; помилкові рядки видимі; частковий збій не залишає “успішний” dataset.

## 03 · MODEL · Моделювати довіру

**Навички:** facts/dimensions, grain, surrogate keys, SCD1/SCD2, metric contracts, dbt tests, lineage, reconciliation.

**Gym:** `04-theory-data-ae` → `05-alive-ae` → `12-sku-minprice-mission`

**Лабораторний спринт:** спроєктувати аналітичний mart для замовлень і платежів, реалізувати dimensions/facts, визначити метрики та перевірити totals проти source.

**Артефакт:** schema diagram + models + metric contract + DQ suite.

**Exit gate:** один рядок має однозначний сенс; joins не множать факти; метрика відтворюється з контракту.

## 04 · PIPELINE · Будувати batch-пайплайни

**Навички:** object storage zones, orchestration, dependencies, retries, sensors, watermark, MERGE/upsert, backfill, state management.

**Gym:** `13-cloud-storage-de` → `14-orchestration-de` → `15-incremental-loads-de`

**Лабораторний спринт:** побудувати nightly pipeline `raw → staging → mart` з late-arriving data, atomic publish і параметризованим backfill.

**Артефакт:** DAG/spec + state table + executable slice + runbook.

**Exit gate:** падіння після transform і до publish відновлюється без втрати, дублів та ручного редагування таблиць.

## 05 · OPERATE · Експлуатувати платформу

**Навички:** streaming semantics, event time, deduplication, schema evolution, ownership, lineage, freshness/volume checks, cost, SLI/SLO.

**Gym:** `16-stream-nosql-de` → `17-governance-ops-de`

**Лабораторний спринт:** додати observability до pipeline, змоделювати silent failure і провести incident review.

**Артефакт:** SLO + alert policy + lineage map + postmortem.

**Exit gate:** система відрізняє “job green” від “data healthy” і дає actionable сигнал із власником.

## 06 · SYSTEM · Зібрати систему цілком

**Навички:** requirements discovery, architecture, batch/stream trade-offs, privacy, cost, capacity, migration and rollout strategy.

**Gym:** `20-sim-product-mobile` → `21-sim-marketplace` → `22-sim-media` → `23-sim-iot-consulting` → `24-sim-fintech` → `30-unique-plays`

Домени тут лише змінюють контекст. Вони не імітують конкретного роботодавця: події, платежі, контент, marketplace та IoT використовуються для перенесення одних інженерних принципів між різними системами.

**Лабораторний спринт:** обрати один домен, зібрати vertical slice, провести failure drill та оформити ADR.

**Артефакт:** architecture diagram + working slice + ADR + validation evidence.

**Exit gate:** пояснити design, bottlenecks, recovery, schema evolution і наступний безпечний крок розвитку.

## 07 · DEFEND · Захистити рішення

**Навички:** system walkthrough, code review, incident explanation, estimation, prioritization, trade-off communication.

**Gym:** `10-interview-company-types` використовується як **Systems & constraints map** → `#/interview` для змішаних задач.

**Фінальний захист:** за 30 хвилин пройти `requirements → design → failure modes → validation`, а потім зробити review альтернативного рішення.

**Артефакт:** portfolio case з README, diagram, reproducible run і decision log.

**Exit gate:** рішення зрозуміле людині, яка не бачила код; твердження підтверджені тестом, метрикою або run output.

---

## Оцінювання

Кожен спринт оцінюється за п’ятьма осями, по `0–2` бали:

| Вісь | 0 | 1 | 2 |
|---|---|---|---|
| Correctness | не працює | happy path | edge cases підтверджені |
| Reliability | rerun небезпечний | частковий захист | idempotent + recovery |
| Data quality | немає checks | базові checks | contracts + reconciliation |
| Operability | “дивись код” | є logs | metrics, runbook, ownership |
| Communication | рішення без причин | описано what | trade-offs і evidence |

`8/10` і відсутність нуля в будь-якій осі — рекомендований gate для переходу.

## Що є архівом

`CAREER-LEVELS.md`, старі markdown interview sprints і зовнішні ресурси — довідка, а не друга програма. Вони не визначають порядок навчання.

## Контентні правила

- Жодних назв роботодавців, leaked tests або припущень про конкретну вакансію.
- Vendor names використовуються лише коли це справжня технологія або API; концепт завжди пояснюється vendor-neutral.
- Кожен блок містить build task, failure task і evidence of completion.
- Multiple choice і drag/match — розминка, не фінал етапу.
- Синтетичні дані мають явний grain, ключі, dirty cases і очікувані invariants.
