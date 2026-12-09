---
title: "globals()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`globals()` returns the dictionary of the current module's global names.**

```python
x = 10
print(globals()["x"], "x" in globals())
globals()["y"] = 20
print(y)
```

```text
10 True
20
```

---

## 2. Why does it exist?
Handy for introspection or creating names dynamically, though it's rarely the best design.

---

## 6. Parameters and return values
### Parameters and returns
- No arguments.
- Returns the live global namespace dict; changes take effect.
> ⚠️ **Watch out:** it is the module's real namespace, so editing it changes your program.

---

## 8. Common mistakes
### Mistake 1: Using it instead of a dict
Keep your own dictionary for dynamic names.

---

## 10. Related concepts
- locals()
- vars()
- exec()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
