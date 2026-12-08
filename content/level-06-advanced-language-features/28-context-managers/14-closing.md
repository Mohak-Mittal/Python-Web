---
title: "closing()"
type: python-function
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`contextlib.closing(obj)` makes any object with a `close()` method usable in a `with` statement.**

```python
from contextlib import closing

class Conn:
    def close(self): print("closed")

with closing(Conn()) as c:
    print("using")
```

```text
using
closed
```

---

## 2. Why does it exist?
Older or third-party objects often have `close()` but no `__enter__`/`__exit__`.

---

## 4. How does it work?
On exit it calls `obj.close()`, whatever happened inside the block.

---

## 8. Common mistakes
### Mistake 1: Wrapping objects that are already context managers
Redundant but harmless; files don't need it.

---

## 10. Related concepts
- Resource Cleanup
- `ExitStack`
- `contextlib`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
