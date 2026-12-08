---
title: "nullcontext()"
type: python-function
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`contextlib.nullcontext(value=None)` is a do-nothing context manager that lets code use `with` even when no real manager is needed.**

```python
from contextlib import nullcontext

def process(lock=None):
    with lock or nullcontext():
        return "done"

print(process())
```

```text
done
```

---

## 2. Why does it exist?
It removes `if` branches: choose the real manager or the dummy, then write a single `with`.

---

## 4. How does it work?
`nullcontext(x)` returns `x` from `__enter__`, handy as a stand-in for an optional file object.

```python
from contextlib import nullcontext
with nullcontext(42) as n:
    print(n)
```

```text
42
```

---

## 8. Common mistakes
### Mistake 1: Writing duplicate code paths
Branching with and without `with` doubles your code.

---

## 10. Related concepts
- `contextlib`
- `ExitStack`
- Optional resources

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
