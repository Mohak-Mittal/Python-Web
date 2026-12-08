---
title: "redirect_stderr()"
type: python-function
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`contextlib.redirect_stderr(target)` temporarily sends writes to `sys.stderr` into another file-like object.**

```python
import io, sys
from contextlib import redirect_stderr

buf = io.StringIO()
with redirect_stderr(buf):
    print("warning!", file=sys.stderr)
print(repr(buf.getvalue()))
```

```text
'warning!\n'
```

---

## 2. Why does it exist?
Capture or silence error output, such as library warnings, in tests and tools.

---

## 4. How does it work?
It works exactly like `redirect_stdout` but for the error stream. Combine both in one `with` to capture all output.

---

## 8. Common mistakes
### Mistake 1: Expecting tracebacks of uncaught errors to be redirected
Uncaught exceptions terminate the program before your block ends; catch them yourself.

---

## 10. Related concepts
- `redirect_stdout()`
- Exception Handling
- Logging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
