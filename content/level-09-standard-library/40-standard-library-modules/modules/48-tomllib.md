---
title: "tomllib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`tomllib` (3.11+) reads TOML configuration files.**

```python
import tomllib
text = """
title = "Demo"
[owner]
name = "Ada"
tags = ["a", "b"]
[server]
port = 8080
"""
cfg = tomllib.loads(text)
print(cfg["owner"]["name"], cfg["server"]["port"], cfg["owner"]["tags"])
```

```text
Ada 8080 ['a', 'b']
```

---

## 2. Why does it exist?
TOML is the format of `pyproject.toml`. It has real types (ints, floats, booleans, dates, arrays). `tomllib` can only read, not write.

---

## 4. How does it work?
Open files in binary mode: `tomllib.load(open("x.toml", "rb"))`. To write TOML use a third-party package such as `tomli-w`.
> 🧠 **Remember:** read with `tomllib`; write with a third-party library.

---

## 8. Common mistakes
### Mistake 1: Opening the file in text mode
`load` needs binary mode.

---

## 10. Related concepts
- configparser
- json
- Packaging and Distribution

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
