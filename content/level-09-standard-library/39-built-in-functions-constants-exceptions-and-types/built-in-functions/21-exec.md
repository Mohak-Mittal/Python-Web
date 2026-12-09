---
title: "exec()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`exec(code)` runs Python statements from a string or code object.**

```python
ns = {}
exec("def sq(n):\n    return n * n\ny = sq(7)", ns)
print(ns["y"])
```

```text
49
```

---

## 2. Why does it exist?
Unlike `eval`, it handles whole statements and returns `None`; results land in the namespace you give it. Used in plugin loaders and educational tools.

---

## 6. Parameters and return values
### Parameters and returns
- `source`: string or code object.
- `globals`, `locals`: namespace dicts.
- Returns `None`.
> ⚠️ **Watch out:** passing a fresh dict keeps its definitions separate; omitting it uses your own globals.

---

## 8. Common mistakes
### Mistake 1: Running untrusted text
`exec` gives full access to your program.

---

## 10. Related concepts
- eval()
- compile()
- globals()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
