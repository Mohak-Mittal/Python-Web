---
title: "except*"
type: python-concept
level: 4
topic: 18
tags: [except]
---

## 1. What is it?

**`except*` (Python 3.11+) handles parts of an `ExceptionGroup` by type. Each `except*` clause receives the matching exceptions as a smaller group.**

```python
try:
    raise ExceptionGroup("g", [ValueError(1), TypeError(2), ValueError(3)])
except* ValueError as eg:
    print("value errors:", len(eg.exceptions))
except* TypeError as eg:
    print("type errors:", len(eg.exceptions))
```

Output:

```text
value errors: 2
type errors: 1
```

---

## 2. Why does it exist?

A plain `except` would stop at the first match. `except*` lets several handlers each deal with their own kind of error.

---

## 3. When should I use it?

Use it with exception groups from concurrent tasks or batch operations.

---

## 4. How does it work?

### Rules

- Several `except*` clauses can run for **one** raised group.
- Each receives an `ExceptionGroup` of the matches.
- Unmatched exceptions are re-raised in a new group.
- You cannot mix `except` and `except*` in the same `try`.
- `return`, `break` and `continue` are not allowed inside `except*`.

```python
try:
    raise ExceptionGroup("g", [ValueError(1), KeyError("k")])
except* ValueError:
    print("handled values")
# KeyError is not handled: the remaining group propagates
```

### Plain exception is wrapped

```python
try:
    raise ValueError("single")
except* ValueError as eg:
    print(type(eg).__name__)          # ExceptionGroup
```

### Re-raise

```python
except* OSError as eg:
    raise                              # re-raises the matched part
```

### With asyncio

```python
async with asyncio.TaskGroup() as tg:
    ...
# errors from tasks arrive as an ExceptionGroup
```

---

## 5. Syntax and rules

```text
try: ...
except* TypeA as eg: ...
except* TypeB as eg: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two handlers

```python
try:
    raise ExceptionGroup("x", [OSError("a"), ValueError("b")])
except* OSError as eg:
    print("os", len(eg.exceptions))
except* ValueError as eg:
    print("value", len(eg.exceptions))
```

### Example 2: Single error

```python
try:
    raise KeyError("k")
except* KeyError as eg:
    print(type(eg).__name__, eg.exceptions)
```

### Example 3: Leftover

```python
try:
    try:
        raise ExceptionGroup("g", [ValueError(1), TypeError(2)])
    except* ValueError:
        pass
except ExceptionGroup as rest:
    print([type(e).__name__ for e in rest.exceptions])
```

### Example 4: Practice

Handle `ValueError` and `TypeError` separately from one `ExceptionGroup`.

---

## 8. Common mistakes

### Mistake 1: Mixing `except` and `except*`.

### Mistake 2: Using `return` inside `except*`.

### Mistake 3: Expecting the handler to get a single exception.

---

## 9. Edge cases

### 1. Needs Python 3.11+.

### 2. Unmatched parts propagate.

### 3. Single exceptions are wrapped in a group.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ExceptionGroup | The container |
| except Statement | Plain handlers |
| asyncio TaskGroup (Level 08) | Source of groups |
| Exception Hierarchy | Class tree |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `except*`.
- [ ] I know its restrictions.
