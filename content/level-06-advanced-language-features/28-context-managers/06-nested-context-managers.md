---
title: "Nested Context Managers"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**Nested context managers are `with` blocks inside other `with` blocks; inner ones clean up first.**

```python
from contextlib import contextmanager

@contextmanager
def tag(name):
    print("open", name)
    try:
        yield
    finally:
        print("close", name)

with tag("outer"):
    with tag("inner"):
        print("body")
```

```text
open outer
open inner
body
close inner
close outer
```

---

## 2. Why does it exist?
Nesting makes dependencies explicit: the inner resource needs the outer one to exist.

---

## 4. How does it work?
If the second manager depends on the first (e.g. a cursor on a connection), nest them. If they are independent, a single `with a, b:` is neater.

---

## 8. Common mistakes
### Mistake 1: Nesting when a comma would do
It adds needless indentation.

---

## 10. Related concepts
- Multiple Context Managers
- `ExitStack`
- Resource Cleanup

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
