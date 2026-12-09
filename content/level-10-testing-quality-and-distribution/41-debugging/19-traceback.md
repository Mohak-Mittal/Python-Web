---
title: "traceback"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**The `traceback` module formats or prints stack traces so you can log or show them yourself.**

```python
import traceback
try:
    {}["k"]
except KeyError:
    text = traceback.format_exc()
print(text.strip().splitlines()[-1])
print(len(traceback.extract_stack()) >= 1)
```

```text
KeyError: 'k'
True
```

---

## 2. Why does it exist?
`traceback.print_exc()` prints to stderr, `format_exc()` returns a string for logging, and `logging.exception()` logs the traceback automatically.

---

## 4. How does it work?
`traceback.TracebackException` and `extract_tb` give structured data (file, line, name) for custom error reports.
> 💡 **Tip:** `log.exception("msg")` is usually the best single line in an `except` block.

---

## 8. Common mistakes
### Mistake 1: `print(e)` alone
You lose the location of the error.

---

## 10. Related concepts
- Reading Tracebacks
- Logging for Debugging
- Post-Mortem Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
