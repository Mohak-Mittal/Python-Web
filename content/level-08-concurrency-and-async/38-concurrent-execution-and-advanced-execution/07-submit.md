---
title: "submit()"
type: python-method
level: 8
topic: 38
tags: []
---

## 1. What is it?
**`executor.submit(fn, *args, **kwargs)` schedules one call and returns a Future immediately.**

```python
from concurrent.futures import ThreadPoolExecutor
def greet(name, punct="!"): return "Hi " + name + punct
with ThreadPoolExecutor() as ex:
    f = ex.submit(greet, "Ada", punct="?")
    print(f.result())
```

```text
Hi Ada?
```

---

## 2. Why does it exist?
Use it for individual, differing jobs or when you need Futures to track them. For "same function over many inputs", `map` is shorter.

---

## 6. Parameters and return values
### Parameters and returns
- `fn`: the callable to run.
- `*args, **kwargs`: passed to `fn`.
- Returns a `Future`.
> 💡 **Tip:** pass the function itself, not `fn()`.

---

## 8. Common mistakes
### Mistake 1: `ex.submit(f(x))`
That calls `f` in the main thread; write `ex.submit(f, x)`.

---

## 10. Related concepts
- map()
- Futures
- as_completed()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
