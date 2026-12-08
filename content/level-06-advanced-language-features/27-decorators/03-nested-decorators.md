---
title: "Nested Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**Nested decorators are decorator definitions with several function layers, such as a decorator factory containing a decorator containing a wrapper.**

```python
def repeat(times):
    def decorator(fn):
        def wrapper(*a, **k):
            for _ in range(times):
                result = fn(*a, **k)
            return result
        return wrapper
    return decorator

@repeat(3)
def hi(): print("hi")

hi()
```

```text
hi
hi
hi
```

---

## 2. Why does it exist?
Each layer captures what it needs through closures: the outer layer the settings, the middle the function, the inner the call arguments.

---

## 4. How does it work?
Read it from the outside in: `repeat(3)` returns `decorator`; `@decorator` is applied to `hi`; the result `wrapper` replaces `hi`.
> 🧠 **Remember:** three nested `def`s means three moments: configure, decorate, call.

---

## 8. Common mistakes
### Mistake 1: Writing `@repeat` without parentheses
Then `hi` is passed in as `times`.

---

## 10. Related concepts
- Decorator Factories
- Closures
- Parameterized Decorators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
