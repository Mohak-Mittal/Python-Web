---
title: "Unsafe Deserialization"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Unsafe deserialization means loading data from an untrusted source into live objects in a way that can run attacker code.**

```python
import json
data = '{"name": "Ada", "age": 36}'
obj = json.loads(data)        # safe: only plain data types come out
print(obj["name"], type(obj).__name__)
```

```text
Ada dict
```

---

## 2. Why does it exist?
Formats like `pickle` rebuild arbitrary objects and can execute code while loading. Safer formats (JSON, CSV, TOML, protobuf) only produce data.

---

## 4. How does it work?
Same risk class: `yaml.load` without `SafeLoader` (use `yaml.safe_load`), `marshal`, `shelve`, and `eval`/`exec` on text.
> ⚠️ **Watch out:** if you didn't create the bytes yourself, never `pickle.loads` them.

---

## 8. Common mistakes
### Mistake 1: `yaml.load(text)`
Use `yaml.safe_load`.

---

## 10. Related concepts
- Pickle Security
- Code Injection
- Input Validation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
