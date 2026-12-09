---
title: "__import__()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`__import__(name)` is the low-level function behind the `import` statement.**

```python
math = __import__("math")
print(math.sqrt(16))
import importlib
json = importlib.import_module("json")
print(json.dumps({"a": 1}))
```

```text
4.0
{"a": 1}
```

---

## 2. Why does it exist?
Use `importlib.import_module` instead to load a module by a string name, for example plugins chosen at runtime.

---

## 6. Parameters and return values
### Parameters and returns
- `name`: module name string.
- Returns the top-level package for dotted names (`__import__("os.path")` returns `os`).
> ⚠️ **Watch out:** that top-level quirk is why `importlib.import_module` is preferred.

---

## 8. Common mistakes
### Mistake 1: Calling `__import__` directly in application code
It's an advanced hook; use `importlib`.

---

## 10. Related concepts
- importlib Module
- exec()
- globals()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
