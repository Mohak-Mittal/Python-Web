---
title: "@contextmanager"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`@contextmanager` turns a generator with a single `yield` into a context manager.**

```python
from contextlib import contextmanager

@contextmanager
def announce(name):
    print("start", name)
    try:
        yield name.upper()
    finally:
        print("end", name)

with announce("job") as n:
    print("working on", n)
```

```text
start job
working on JOB
end job
```

---

## 2. Why does it exist?
It is much shorter than a class: code before `yield` is `__enter__`, code after it is `__exit__`.

---

## 4. How does it work?
Wrap the `yield` in `try/finally` so cleanup runs even when the block raises; the exception is re-raised at the `yield`.

```python
from contextlib import contextmanager
@contextmanager
def g():
    try:
        yield
    except ValueError:
        print("caught")
with g():
    raise ValueError
```

```text
caught
```

---

## 8. Common mistakes
### Mistake 1: Skipping `try/finally`
Cleanup is skipped when the block raises.

### Mistake 2: Yielding twice
Raises `RuntimeError: generator didn't stop`.

---

## 10. Related concepts
- Custom Context Managers
- Generators
- `@asynccontextmanager`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
