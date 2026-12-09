---
title: "logging"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`logging` records messages with severity levels, and sends them to the console, files or elsewhere.**

```python
import logging, io
buf = io.StringIO()
logging.basicConfig(stream=buf, level=logging.INFO, format="%(levelname)s:%(name)s:%(message)s")
log = logging.getLogger("app")
log.debug("hidden"); log.info("started"); log.warning("careful %s", 42)
try:
    1 / 0
except ZeroDivisionError:
    log.exception("failed")
print(buf.getvalue().splitlines()[:3])
```

```text
['INFO:app:started', 'WARNING:app:careful 42', 'ERROR:app:failed']
```

---

## 2. Why does it exist?
Unlike `print`, you can filter by level (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`), add timestamps, write to files and silence modules.

---

## 4. How does it work?
Libraries create loggers with `getLogger(__name__)`; applications configure handlers once. Use lazy formatting: `log.info("x=%s", x)`.
> 💡 **Tip:** use `log.exception` inside `except` to include the traceback.

---

## 8. Common mistakes
### Mistake 1: Using `print` for diagnostics
You can't turn it off or route it.

---

## 10. Related concepts
- warnings
- traceback
- Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
