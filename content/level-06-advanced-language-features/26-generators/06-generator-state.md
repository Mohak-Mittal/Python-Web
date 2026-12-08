---
title: "Generator State"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A generator is always in one of four states: created, running, suspended or closed.**

```python
import inspect
def g():
    yield 1
x = g()
print(inspect.getgeneratorstate(x))
next(x)
print(inspect.getgeneratorstate(x))
x.close()
print(inspect.getgeneratorstate(x))
```

```text
GEN_CREATED
GEN_SUSPENDED
GEN_CLOSED
```

---

## 2. Why does it exist?
The state explains errors such as "generator already executing" or why `send(value)` fails on a brand-new generator.

---

## 4. How does it work?
States: `GEN_CREATED`, `GEN_RUNNING`, `GEN_SUSPENDED`, `GEN_CLOSED`. Local variables survive while suspended.

```python
def running_total():
    total = 0
    while True:
        total += yield total

r = running_total()
next(r)
print(r.send(5), r.send(10))
```

```text
5 15
```

---

## 8. Common mistakes
### Mistake 1: `send(non-None)` on a just-created generator
It raises `TypeError`. Prime it with `next(g)` first.

---

## 10. Related concepts
- Generator Objects
- `send()`
- `close()`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
