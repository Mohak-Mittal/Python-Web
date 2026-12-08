---
title: "throw()"
type: python-method
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`gen.throw(exc)` raises an exception inside the generator at the point where it is paused.**

```python
def g():
    try:
        yield 1
    except ValueError:
        yield "recovered"

x = g()
next(x)
print(x.throw(ValueError("boom")))
```

```text
recovered
```

---

## 2. Why does it exist?
It lets the caller signal problems to a coroutine-style generator, which can handle them or clean up.

---

## 4. How does it work?
If the generator doesn't catch the exception, it propagates out of `throw()` and the generator closes.

```python
def g():
    yield 1

x = g()
next(x)
try:
    x.throw(KeyError("k"))
except KeyError as e:
    print("escaped:", e)
```

```text
escaped: 'k'
```

---

## 8. Common mistakes
### Mistake 1: Throwing into an unstarted generator
The exception is raised immediately at the start of the body.

---

## 10. Related concepts
- `send()`
- `close()`
- Exception handling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
