---
title: "traceback"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`traceback` formats and prints the stack trace of an exception, so you can log or display it yourself.**

```python
import traceback
def f(): return 1 / 0
try:
    f()
except ZeroDivisionError:
    text = traceback.format_exc()
print(text.splitlines()[0])
print(text.strip().splitlines()[-1])
```

```text
Traceback (most recent call last):
ZeroDivisionError: division by zero
```

---

## 2. Why does it exist?
Use `traceback.format_exc()` to log the full story of an error, or `traceback.print_exc()` to show it during development.

---

## 4. How does it work?
`logging.exception("message")` inside an `except` block does the same automatically. `TracebackException` gives structured access.
> 💡 **Tip:** log tracebacks, not just `str(e)`: the line numbers matter.

---

## 8. Common mistakes
### Mistake 1: Logging only `str(e)`
You lose where it happened.

---

## 10. Related concepts
- logging
- pdb
- Built-in Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
