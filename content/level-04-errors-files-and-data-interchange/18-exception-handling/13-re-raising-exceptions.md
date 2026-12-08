---
title: "Re-Raising Exceptions"
type: python-concept
level: 4
topic: 18
tags: [re-raising-exceptions]
---

## 1. What is it?

**Re-raising means catching an exception, doing something with it (like logging), then raising the same exception again with a bare `raise`.**

```python
try:
    risky()
except Exception as e:
    print("logging:", e)
    raise
```

---

## 2. Why does it exist?

Sometimes you must react to an error (log, clean up) but still let callers handle it.

---

## 3. When should I use it?

Use it for logging, cleanup and adding context while keeping the original error and traceback.

---

## 4. How does it work?

### Bare `raise`

Inside `except`, `raise` re-raises the **current** exception with its original traceback.

```python
import logging

def process(item):
    try:
        return 10 / item
    except ZeroDivisionError:
        logging.exception("division failed for %r", item)
        raise
```

### Not the same as `raise e`

```python
except ValueError as e:
    raise e          # adds a traceback line here (still works, but bare raise is cleaner)
```

### Re-raise a different exception

```python
except KeyError as e:
    raise ConfigError("missing setting") from e
```

### Re-raise only some

```python
except OSError as e:
    if e.errno != 2:         # not "file not found"
        raise
    # handle file-not-found here
```

### Cleanup then raise

```python
try:
    do_work()
except Exception:
    rollback()
    raise
```

---

## 5. Syntax and rules

```text
except E:
    ...
    raise
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Log and raise

```python
def f():
    try:
        1 / 0
    except ZeroDivisionError:
        print("logged")
        raise
try:
    f()
except ZeroDivisionError:
    print("caller handled it")
```

### Example 2: Conditional

```python
try:
    open("nothing")
except OSError as e:
    if e.errno != 2:
        raise
    print("no such file")
```

### Example 3: Wrap

```python
try:
    int("x")
except ValueError as e:
    try:
        raise RuntimeError("bad config") from e
    except RuntimeError as r:
        print(r.__cause__)
```

### Example 4: Practice

Write a handler that logs an error and re-raises it, and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Swallowing the error after logging.

### Mistake 2: Using bare `raise` outside `except` (`RuntimeError`).

### Mistake 3: Catching and re-raising everything unnecessarily.

---

## 9. Edge cases

### 1. Bare `raise` keeps the original traceback.

### 2. `raise` outside a handler raises `RuntimeError: No active exception`.

### 3. Logging then raising can log the same error twice.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| raise Statement | Basics |
| Exception Chaining | `__context__` and `__cause__` |
| raise from | Explicit cause |
| Tracebacks | What is preserved |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can re-raise correctly.
- [ ] I avoid swallowing errors.
