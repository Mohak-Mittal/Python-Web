---
title: "send()"
type: python-method
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`gen.send(value)` resumes a paused generator and makes the `yield` expression evaluate to `value`.**

```python
def accumulator():
    total = 0
    while True:
        x = yield total
        total += x

acc = accumulator()
next(acc)
print(acc.send(10), acc.send(5))
```

```text
10 15
```

---

## 2. Why does it exist?
It turns a generator into a two-way channel, the basis of coroutines before `async`/`await`.

---

## 4. How does it work?
Order of events: `send(v)` resumes, `yield` receives `v`, code runs to the next `yield`, and that yielded value is what `send` returns. The first call must be `next(g)` or `send(None)`.
> ⚠️ **Watch out:** `send()` before the first `next()` with a non-None value raises `TypeError: can't send non-None value to a just-started generator`.

---

## 8. Common mistakes
### Mistake 1: Forgetting to prime the generator
Always advance to the first `yield` before sending.

---

## 10. Related concepts
- `yield`
- Generator State
- `throw()`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
