---
title: "Logging Configuration"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Logging can be configured in code with `basicConfig`, or from a dictionary or file with `dictConfig`.**

```python
import logging, logging.config, io
logging.config.dictConfig({
    "version": 1,
    "formatters": {"f": {"format": "%(levelname)s|%(name)s|%(message)s"}},
    "handlers": {"h": {"class": "logging.StreamHandler", "formatter": "f", "stream": "ext://sys.stdout"}},
    "loggers": {"myapp": {"handlers": ["h"], "level": "INFO", "propagate": False}},
    "disable_existing_loggers": False,
})
logging.getLogger("myapp.db").info("connected")
```

```text
INFO|myapp.db|connected
```

---

## 2. Why does it exist?
Configure logging once, at application startup. Libraries should only create loggers (`getLogger(__name__)`) and never configure handlers.

---

## 4. How does it work?
`dictConfig` is the recommended modern style; `fileConfig` reads INI files. Child loggers like `myapp.db` inherit from `myapp`.
> 🧠 **Remember:** libraries log; applications configure.

---

## 8. Common mistakes
### Mistake 1: Calling `basicConfig` inside a library
It takes control of the application's logging.

---

## 10. Related concepts
- Logging Handlers
- Logging Formatters
- Logging Levels

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
