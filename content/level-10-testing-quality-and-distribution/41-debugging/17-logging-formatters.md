---
title: "Logging Formatters"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**A formatter controls what each log line looks like: time, level, name, message.**

```python
import logging, io
buf = io.StringIO()
h = logging.StreamHandler(buf)
h.setFormatter(logging.Formatter("%(levelname)-7s %(name)s: %(message)s"))
log = logging.getLogger("demo.fmt"); log.setLevel(logging.INFO); log.propagate = False
log.addHandler(h)
log.warning("disk %d%% full", 91)
print(buf.getvalue().strip())
```

```text
WARNING demo.fmt: disk 91% full
```

---

## 2. Why does it exist?
Add `%(asctime)s`, `%(funcName)s`, `%(lineno)d`, `%(threadName)s` or `%(process)d` to find where messages came from. Time formatting uses `datefmt`.

---

## 4. How does it work?
For machine-readable logs use JSON formatting (via a custom `Formatter` or a library). Use UTC with `logging.Formatter.converter = time.gmtime`.
> 💡 **Tip:** include the logger name so you know which module spoke.

---

## 8. Common mistakes
### Mistake 1: A format with no timestamp
Hard to correlate events.

---

## 10. Related concepts
- Logging Handlers
- Logging Configuration
- Logging for Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
