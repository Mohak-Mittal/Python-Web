---
title: "Resource Cleanup"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**Resource cleanup means releasing files, locks and connections reliably, which `with` guarantees even after errors.**

```python
class Res:
    def __enter__(self):
        print("acquire")
        return self
    def __exit__(self, *a):
        print("release")

try:
    with Res():
        raise RuntimeError("oops")
except RuntimeError:
    print("handled")
```

```text
acquire
release
handled
```

---

## 2. Why does it exist?
Leaked resources cause locked files, exhausted connections and memory growth. Pairing acquire and release in one construct prevents that.

---

## 4. How does it work?
Equivalent to `try/finally`, but reusable. Resources released by `__del__` are not guaranteed to be timely; prefer explicit `with`.
> 💡 **Tip:** if an object has a `close()` method but isn't a context manager, wrap it with `contextlib.closing()`.

---

## 8. Common mistakes
### Mistake 1: Relying on garbage collection to close things
Timing isn't guaranteed (especially on PyPy).

---

## 10. Related concepts
- `closing()`
- `ExitStack`
- File Handling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
