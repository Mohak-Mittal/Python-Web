---
title: "contextlib"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`contextlib` is the standard-library module with tools for creating and combining context managers.**

```python
import contextlib
print(sorted(n for n in ("contextmanager", "suppress", "closing", "ExitStack", "nullcontext", "redirect_stdout") if hasattr(contextlib, n)))
```

```text
['ExitStack', 'closing', 'contextmanager', 'nullcontext', 'redirect_stdout', 'suppress']
```

---

## 2. Why does it exist?
Writing a full class for every `with` is tedious. `contextlib` turns generators and callables into context managers.

---

## 4. How does it work?
Key tools: `@contextmanager`, `@asynccontextmanager`, `suppress`, `closing`, `ExitStack`, `nullcontext`, `redirect_stdout/stderr`, and `chdir` (3.11+).

---

## 8. Common mistakes
### Mistake 1: Reinventing `suppress` with try/except in a class
Use the built-in.

---

## 10. Related concepts
- `@contextmanager`
- `ExitStack`
- `suppress`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
