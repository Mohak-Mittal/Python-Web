---
title: "Function Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A function decorator wraps a plain function, usually using a nested `wrapper` that accepts `*args, **kwargs`.**

```python
import time

def timed(fn):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        wrapper.last = time.perf_counter() - start
        return result
    return wrapper

@timed
def work(n): return sum(range(n))

print(work(1000), work.last >= 0)
```

```text
499500 True
```

---

## 2. Why does it exist?
It is the standard way to attach cross-cutting behaviour such as timing, retries or logging.

---

## 4. How does it work?
Pattern: accept `fn`, define `wrapper(*args, **kwargs)`, call `fn`, return its result, then return `wrapper`. Using `*args, **kwargs` makes the decorator work on any signature.
> 💡 **Tip:** always add `@functools.wraps(fn)` to the wrapper so name and docstring survive.

---

## 8. Common mistakes
### Mistake 1: Hard-coding the wrapper's parameters
The decorator then breaks on functions with different signatures.

---

## 10. Related concepts
- `functools.wraps()`
- Decorators with Arguments
- Stateful Decorators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
