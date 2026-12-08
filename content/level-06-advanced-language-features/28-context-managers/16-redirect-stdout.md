---
title: "redirect_stdout()"
type: python-function
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`contextlib.redirect_stdout(target)` temporarily sends everything printed to `sys.stdout` into another file-like object.**

```python
import io
from contextlib import redirect_stdout

buf = io.StringIO()
with redirect_stdout(buf):
    print("hidden")
print("captured:", buf.getvalue().strip())
```

```text
captured: hidden
```

---

## 2. Why does it exist?
It captures output of code that uses `print`, for tests or for silencing noisy libraries.

---

## 4. How does it work?
It swaps `sys.stdout` and restores it afterwards. It is not thread-safe, since `sys.stdout` is global.
> ⚠️ **Watch out:** it does not capture output written directly by C code or subprocesses.

---

## 8. Common mistakes
### Mistake 1: Forgetting it affects the whole process
Other threads printing at the same time are also redirected.

---

## 10. Related concepts
- `redirect_stderr()`
- `io.StringIO`
- Testing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
