---
title: "Logging for Debugging"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Logging records what happened and when, so you can debug problems you weren't watching live.**

```python
import logging, io
buf = io.StringIO()
logging.basicConfig(stream=buf, level=logging.DEBUG, format="%(levelname)s %(message)s")
log = logging.getLogger("shop")
log.debug("cart=%s", [1, 2])
log.info("checkout started")
print(buf.getvalue().splitlines())
```

```text
['DEBUG cart=[1, 2]', 'INFO checkout started']
```

---

## 2. Why does it exist?
Unlike `print`, levels and destinations are configurable, so debug detail can be on in development and off in production.

---

## 4. How does it work?
Log events with context (ids, values), not just "error". Use `log.exception()` inside `except` to include the traceback.
> 💡 **Tip:** use `%s` lazy arguments: `log.debug("x=%s", x)`.

---

## 8. Common mistakes
### Mistake 1: Logging secrets
Never log passwords, tokens or full card numbers.

---

## 10. Related concepts
- Logging Levels
- Logging Handlers
- Print Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
