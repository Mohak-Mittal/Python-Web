---
title: "ExceptionGroup"
type: python-concept
level: 4
topic: 18
tags: [exceptiongroup]
---

## 1. What is it?

**`ExceptionGroup` (Python 3.11+) bundles several unrelated exceptions into one, so many errors can be raised and handled together.**

```python
eg = ExceptionGroup("several problems", [
    ValueError("bad value"),
    TypeError("bad type"),
])
print(eg)
print(eg.exceptions)
```

---

## 2. Why does it exist?

Concurrent tasks (like `asyncio.TaskGroup`) can fail at the same time. A single exception cannot describe several failures.

---

## 3. When should I use it?

Use it when collecting errors from parallel work or from validation of many items.

---

## 4. How does it work?

### Creating

```python
errors = [ValueError("a"), KeyError("b"), OSError("c")]
group = ExceptionGroup("batch failed", errors)
print(len(group.exceptions))          # 3
print(group.message)                  # batch failed
```

### Raising and catching with `except*`

```python
try:
    raise ExceptionGroup("g", [ValueError(1), TypeError(2)])
except* ValueError as eg:
    print("values:", eg.exceptions)
except* TypeError as eg:
    print("types:", eg.exceptions)
```

(See the `except*` note.)

### Splitting

```python
matched, rest = group.split(ValueError)
print(matched, rest)
sub = group.subgroup(lambda e: isinstance(e, OSError))
```

### Rules

- `ExceptionGroup` can only contain `Exception` instances (use `BaseExceptionGroup` for others).
- Groups can be nested.
- The list must not be empty.

### Where it appears

`asyncio.TaskGroup`, `asyncio.timeout`, test frameworks, libraries that run many jobs.

---

## 5. Syntax and rules

```text
ExceptionGroup(message, [exceptions])
group.exceptions   group.split(type)   group.subgroup(predicate)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Create

```python
g = ExceptionGroup("errors", [ValueError("v"), KeyError("k")])
print(len(g.exceptions))
```

### Example 2: Split

```python
ok, rest = g.split(ValueError)
print(type(ok).__name__, len(ok.exceptions), len(rest.exceptions))
```

### Example 3: Validation batch

```python
def validate(rows):
    errors = []
    for i, r in enumerate(rows):
        if r < 0:
            errors.append(ValueError(f"row {i} negative"))
    if errors:
        raise ExceptionGroup("validation failed", errors)
try:
    validate([1, -1, -2])
except* ValueError as eg:
    print(len(eg.exceptions))
```

### Example 4: Practice

Collect all conversion errors from a list of strings into one `ExceptionGroup`.

---

## 8. Common mistakes

### Mistake 1: Using Python older than 3.11.

### Mistake 2: Trying to catch with plain `except`.

### Mistake 3: Empty exception lists (`ValueError`).

---

## 9. Edge cases

### 1. Groups can nest.

### 2. `BaseExceptionGroup` accepts `BaseException`s.

### 3. `derive()` controls split/subgroup results.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| except star | Catching groups |
| Exception Hierarchy | Where groups sit |
| asyncio (Level 08) | TaskGroup |
| Multiple Exception Types | Different idea |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and inspect exception groups.
- [ ] I know `split` and `subgroup`.
