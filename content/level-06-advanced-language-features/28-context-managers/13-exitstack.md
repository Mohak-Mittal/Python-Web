---
title: "ExitStack"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`ExitStack` is a context manager that holds a dynamic number of other context managers and exits them in reverse order.**

```python
from contextlib import ExitStack, contextmanager

@contextmanager
def tag(n):
    print("open", n)
    yield
    print("close", n)

with ExitStack() as stack:
    for n in "abc":
        stack.enter_context(tag(n))
    print("body")
```

```text
open a
open b
open c
body
close c
close b
close a
```

---

## 2. Why does it exist?
A normal `with` needs the number of managers known when you write the code. `ExitStack` handles "open all these files" loops.

---

## 4. How does it work?
Also: `stack.callback(fn, *args)` registers any cleanup function, `stack.pop_all()` transfers ownership for later closing.

---

## 8. Common mistakes
### Mistake 1: Forgetting to use it in a `with`
Cleanup only happens at the end of the `with`, or when you call `close()`.

---

## 10. Related concepts
- Multiple Context Managers
- Resource Cleanup
- `contextlib`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
