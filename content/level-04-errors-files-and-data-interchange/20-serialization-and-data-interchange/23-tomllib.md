---
title: "tomllib"
type: python-concept
level: 4
topic: 20
tags: [tomllib]
---

## 1. What is it?

**`tomllib` (Python 3.11+) reads TOML configuration files. TOML is a clear, typed format used by `pyproject.toml`.**

```python
import tomllib

with open("pyproject.toml", "rb") as f:
    data = tomllib.load(f)
print(data["project"]["name"])
```

---

## 2. Why does it exist?

TOML is easy for humans to read, has real types (ints, floats, booleans, dates, arrays, tables) and is the standard for Python project configuration.

---

## 3. When should I use it?

Use TOML for application settings and project files. `tomllib` only **reads**; use `tomli_w` or `tomlkit` to write.

---

## 4. How does it work?

### Example file

```toml
title = "Demo"
debug = false
ports = [8000, 8001]

[database]
host = "localhost"
port = 5432
created = 2025-08-05

servers
name = "alpha"

servers
name = "beta"
```

### Loading

```python
import tomllib

text = '''
title = "Demo"
ports = [1, 2]
[db]
host = "x"
'''
data = tomllib.loads(text)
print(data)        # {'title': 'Demo', 'ports': [1, 2], 'db': {'host': 'x'}}
```

### Types

| TOML | Python |
|---|---|
| string | `str` |
| integer | `int` |
| float | `float` |
| boolean | `bool` |
| datetime / date / time | `datetime` / `date` / `time` |
| array | `list` |
| table | `dict` |
| array of tables `x` | `list` of `dict` |

### Rules

- Open files in **binary** mode (`"rb"`).
- `tomllib.loads` takes a `str`.
- Errors: `tomllib.TOMLDecodeError`.

### Older Python

Use the `tomli` package (same API).

### Writing TOML

Third party: `tomli_w`, `tomlkit`.

---

## 5. Syntax and rules

```text
tomllib.load(binary_file)   tomllib.loads(text)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parse

```python
import tomllib
d = tomllib.loads('a = 1\n[t]\nb = "x"')
print(d["t"]["b"])
```

### Example 2: Arrays of tables

```python
d = tomllib.loads('u\nn = "a"\nu\nn = "b"')
print([x["n"] for x in d["u"]])
```

### Example 3: Error

```python
try:
    tomllib.loads("x = ")
except tomllib.TOMLDecodeError:
    print("invalid toml")
```

### Example 4: Practice

Write a TOML settings file and read it into a dictionary.

---

## 8. Common mistakes

### Mistake 1: Opening the file in text mode.

### Mistake 2: Expecting to write TOML with `tomllib`.

### Mistake 3: Using Python older than 3.11 without `tomli`.

---

## 9. Edge cases

### 1. Comments start with `#`.

### 2. Keys can be dotted.

### 3. Dates are real date objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| configparser | INI alternative |
| JSON | Alternative |
| pyproject.toml (Level 10) | Packaging config |
| YAML Concepts | Another config format |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read TOML with `tomllib`.
- [ ] I know its type mapping.
