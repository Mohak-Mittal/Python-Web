---
title: "configparser"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`configparser` reads and writes INI-style config files with sections and keys.**

```python
import configparser
cp = configparser.ConfigParser()
cp.read_string("[server]\nhost = localhost\nport = 8080\ndebug = yes\n")
print(cp["server"]["host"], cp.getint("server", "port"), cp.getboolean("server", "debug"))
print(cp.get("server", "missing", fallback="n/a"), cp.sections())
```

```text
localhost 8080 True
n/a ['server']
```

---

## 2. Why does it exist?
Simple human-editable settings. Values are strings; use `getint`, `getfloat`, `getboolean` to convert.

---

## 4. How does it work?
Supports `DEFAULT` sections, interpolation (`%(name)s`) and `.write()` to save. For nested data prefer TOML or JSON.
> 💡 **Tip:** use `fallback=` for optional settings.

---

## 8. Common mistakes
### Mistake 1: Forgetting values are strings
`cp["a"]["port"] + 1` raises `TypeError`.

---

## 10. Related concepts
- tomllib
- json
- os

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
