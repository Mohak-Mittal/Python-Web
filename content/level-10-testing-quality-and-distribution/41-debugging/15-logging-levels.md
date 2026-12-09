---
title: "Logging Levels"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Logging levels rank messages: DEBUG, INFO, WARNING, ERROR, CRITICAL.**

```python
import logging
for name in ("DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"):
    print(name, getattr(logging, name))
log = logging.getLogger("x")
log.setLevel(logging.WARNING)
print(log.isEnabledFor(logging.INFO), log.isEnabledFor(logging.ERROR))
```

```text
DEBUG 10
INFO 20
WARNING 30
ERROR 40
CRITICAL 50
False True
```

---

## 2. Why does it exist?
Setting a level hides everything below it. `DEBUG` (10) is detailed diagnostics, `INFO` (20) is normal events, `WARNING` (30) is "something odd", `ERROR` (40) is a failed action, `CRITICAL` (50) is the program may stop.

---

## 4. How does it work?
The default level of the root logger is `WARNING`, which is why `log.info` seems to print nothing until you configure it.
> 🧠 **Remember:** 10, 20, 30, 40, 50.

---

## 8. Common mistakes
### Mistake 1: Wondering why `info()` prints nothing
Call `logging.basicConfig(level=logging.INFO)`.

---

## 10. Related concepts
- Logging for Debugging
- Logging Handlers
- Logging Formatters

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
