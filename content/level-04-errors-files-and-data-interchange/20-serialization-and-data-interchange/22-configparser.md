---
title: "configparser"
type: python-concept
level: 4
topic: 20
tags: [configparser]
---

## 1. What is it?

**`configparser` reads and writes INI-style configuration files, which have sections and `key = value` pairs.**

```ini
[database]
host = localhost
port = 5432

[app]
debug = true
```

```python
import configparser

cfg = configparser.ConfigParser()
cfg.read("settings.ini", encoding="utf-8")
print(cfg["database"]["host"])
```

---

## 2. Why does it exist?

Settings should live outside code so they can be changed without editing programs.

---

## 3. When should I use it?

Use it for simple human-edited configuration. Use TOML or JSON for nested or typed settings.

---

## 4. How does it work?

### Reading

```python
import configparser
cfg = configparser.ConfigParser()
cfg.read_string("""
[server]
host = example.com
port = 8080
debug = yes
timeout = 2.5
""")

print(cfg["server"]["host"])                 # example.com
print(cfg.getint("server", "port"))          # 8080
print(cfg.getboolean("server", "debug"))     # True
print(cfg.getfloat("server", "timeout"))     # 2.5
print(cfg.get("server", "missing", fallback="n/a"))
print(cfg.sections(), dict(cfg["server"]))
```

### Writing

```python
cfg["new"] = {"key": "value"}
cfg["server"]["port"] = "9090"       # values must be strings
with open("out.ini", "w", encoding="utf-8") as f:
    cfg.write(f)
```

### Features

- `[DEFAULT]` section values apply to all sections.
- Interpolation: `path = %(base)s/data`.
- Comments with `#` or `;`.
- Keys are case-insensitive (lower-cased) by default.
- Booleans: `1/yes/true/on` and `0/no/false/off`.

### Limits

All values are strings; no nesting; no lists.

### Related

`ExtendedInterpolation` uses `${section:key}` style.

---

## 5. Syntax and rules

```text
configparser.ConfigParser()   read()   get / getint / getboolean   write()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read and convert

```python
import configparser
c = configparser.ConfigParser()
c.read_string("[a]\nn = 5\nflag = true")
print(c.getint("a", "n") + 1, c.getboolean("a", "flag"))
```

### Example 2: Defaults

```python
c = configparser.ConfigParser()
c.read_string("[DEFAULT]\nlang = en\n[user]\nname = Asha")
print(c["user"]["lang"])
```

### Example 3: Write

```python
import io
c = configparser.ConfigParser()
c["app"] = {"mode": "dev"}
buf = io.StringIO(); c.write(buf)
print(buf.getvalue().strip())
```

### Example 4: Practice

Create a config file with two sections and read each value with the right type.

---

## 8. Common mistakes

### Mistake 1: Assigning non-string values.

### Mistake 2: Case-insensitive keys surprises.

### Mistake 3: Using it for complex nested config.

---

## 9. Edge cases

### 1. `%` needs doubling when interpolation is on.

### 2. Multi-line values work with indentation.

### 3. Missing section raises `NoSectionError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| INI Files | The format |
| tomllib | Modern alternative |
| JSON | Nested config |
| os.environ | Environment settings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write INI files with `configparser`.
- [ ] I use typed getters.
