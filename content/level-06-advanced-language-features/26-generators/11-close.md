---
title: "close()"
type: python-method
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`gen.close()` stops a generator by raising `GeneratorExit` at its paused `yield`, letting `finally` blocks run.**

```python
def g():
    try:
        yield 1
        yield 2
    finally:
        print("cleanup")

x = g()
next(x)
x.close()
print("closed")
```

```text
cleanup
closed
```

---

## 2. Why does it exist?
It guarantees resources (files, locks) held by a half-finished generator are released promptly.

---

## 4. How does it work?
Python calls `close()` automatically when the generator is garbage collected. Catching `GeneratorExit` and then yielding again causes `RuntimeError`.
> 💡 **Tip:** wrap generator-held resources in `try/finally` or a `with` block.

---

## 8. Common mistakes
### Mistake 1: Yielding inside `except GeneratorExit`
It raises `RuntimeError: generator ignored GeneratorExit`.

---

## 10. Related concepts
- Generator State
- `throw()`
- Context managers

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
