---
title: "INI Files"
type: python-concept
level: 4
topic: 20
tags: [ini-files]
---

## 1. What is it?

**INI files are simple text configuration files organised in `[sections]` containing `key = value` lines.**

```ini
; comment
[general]
name = My App
version = 1.2

[paths]
data = /var/data
logs = %(data)s/logs
```

---

## 2. Why does it exist?

INI is easy to read and edit by hand, and has been used for decades on Windows and Unix.

---

## 3. When should I use it?

Use it for simple flat configuration. For nesting or types choose TOML or JSON.

---

## 4. How does it work?

### Syntax

- `[section]` headers.
- `key = value` or `key: value`.
- Comments: lines starting with `#` or `;`.
- Values are plain text (no quotes needed).
- Multi-line values by indenting continuation lines.
- Optional `[DEFAULT]` section.

### Reading with Python

```python
import configparser

cfg = configparser.ConfigParser()
cfg.read("app.ini", encoding="utf-8")
for section in cfg.sections():
    for key, value in cfg[section].items():
        print(section, key, value)
```

### Writing

```python
cfg = configparser.ConfigParser()
cfg["general"] = {"name": "My App", "version": "1.2"}
with open("app.ini", "w", encoding="utf-8") as f:
    cfg.write(f)
```

### Limitations

- No standard: dialects differ.
- No types, lists or nesting.
- Key case and duplicate handling vary.

### Where you meet it

`.ini`, `.cfg`, `setup.cfg`, `tox.ini`, `pytest.ini`, Windows settings.

### Alternatives

TOML (typed), JSON, YAML, environment variables.

---

## 5. Syntax and rules

```text
[section]
key = value
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parse text

```python
import configparser
c = configparser.ConfigParser()
c.read_string("[s]\na = 1\nb = two")
print(dict(c["s"]))
```

### Example 2: Sections

```python
print(c.sections())
```

### Example 3: Interpolation

```python
c.read_string("[p]\nbase = /x\nfull = %(base)s/y")
print(c["p"]["full"])
```

### Example 4: Practice

Create an INI file for a game (video, audio, controls) and read all settings.

---

## 8. Common mistakes

### Mistake 1: Quoting values unnecessarily.

### Mistake 2: Assuming types.

### Mistake 3: Mixing comment styles.

---

## 9. Edge cases

### 1. Different tools treat `;` inline comments differently.

### 2. Whitespace around `=` is ignored.

### 3. Section names are case-sensitive; keys are not (by default).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| configparser | The Python module |
| tomllib | Typed alternative |
| JSON | Nested alternative |
| Environment Variables | Other settings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write INI files.
- [ ] I know when to choose another format.
