---
title: "Logging Handlers"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**A handler decides where log records go: console, file, network, email.**

```python
import logging, io
log = logging.getLogger("demo.handlers")
log.setLevel(logging.INFO); log.propagate = False
a, b = io.StringIO(), io.StringIO()
h1 = logging.StreamHandler(a)
h2 = logging.StreamHandler(b); h2.setLevel(logging.ERROR)
log.addHandler(h1); log.addHandler(h2)
log.info("hello"); log.error("boom")
print(a.getvalue().split(), b.getvalue().split())
```

```text
['hello', 'boom'] ['boom']
```

---

## 2. Why does it exist?
One logger can feed several handlers, each with its own level and format. Common ones: `StreamHandler`, `FileHandler`, `RotatingFileHandler`, `TimedRotatingFileHandler`, `SMTPHandler`.

---

## 4. How does it work?
Rotating handlers keep log files from growing without limit. Remember to avoid adding the same handler twice, or lines repeat.
> ⚠️ **Watch out:** configure handlers once, not on every function call.

---

## 8. Common mistakes
### Mistake 1: Duplicate log lines
Handlers were added more than once.

---

## 10. Related concepts
- Logging Formatters
- Logging Configuration
- Logging Levels

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
