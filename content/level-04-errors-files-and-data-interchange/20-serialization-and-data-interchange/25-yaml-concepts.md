---
title: "YAML Concepts"
type: python-concept
level: 4
topic: 20
tags: [yaml-concepts]
---

## 1. What is it?

**YAML is a human-friendly data format that uses indentation instead of brackets. Python has no built-in YAML module; the common library is `PyYAML` (`import yaml`).**

```yaml
name: Asha
age: 21
skills:
  - Python
  - SQL
address:
  city: Delhi
  pin: "110001"
```

---

## 2. Why does it exist?

YAML is popular for configuration (Docker Compose, Kubernetes, GitHub Actions, Ansible) because it is readable and supports comments.

---

## 3. When should I use it?

Use it when a tool requires it or for human-edited nested configuration. Be careful with parsing and security.

---

## 4. How does it work?

### Syntax basics

```yaml
# comment
string: hello
number: 42
float: 3.14
boolean: true
nothing: null
list:
  - a
  - b
inline_list: [1, 2, 3]
mapping:
  key: value
inline_map: {x: 1, y: 2}
multiline: |
  line one
  line two
folded: >
  these lines
  become one
```

### PyYAML

```python
# pip install pyyaml
import yaml

data = yaml.safe_load(open("config.yaml", encoding="utf-8"))
text = yaml.safe_dump(data, sort_keys=False, allow_unicode=True)
```

### Always use `safe_load`

`yaml.load` with the default or full loader can create arbitrary Python objects and execute code. Use `yaml.safe_load` for any data you do not fully control.

### Gotchas

- Indentation must use spaces (no tabs).
- Strings like `yes`, `no`, `on`, `off`, `1.0`, `0123`, `1e3` may be converted to booleans or numbers (the "Norway problem": `NO` becomes `False`). Quote them.
- Duplicate keys may silently overwrite.
- Anchors and aliases (`&a`, `*a`) allow reuse.

### Alternatives

TOML (stricter, simpler), JSON (portable), `ruamel.yaml` (keeps comments).

---

## 5. Syntax and rules

```text
key: value
- list item
yaml.safe_load(...)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Safe load (if installed)

```python
try:
    import yaml
    print(yaml.safe_load("a: 1\nb: [x, y]"))
except ImportError:
    print("PyYAML not installed")
```

### Example 2: Quote problems

```text
country: NO        # becomes False in YAML 1.1 parsers
country: "NO"      # string
```

### Example 3: Compare

```text
JSON: {"a": [1, 2]}
YAML: a:
        - 1
        - 2
```

### Example 4: Practice

Write a YAML config for a small web app (name, port, features list) and parse it with `safe_load`.

---

## 8. Common mistakes

### Mistake 1: Using `yaml.load` on untrusted data.

### Mistake 2: Tabs for indentation.

### Mistake 3: Unquoted ambiguous strings.

---

## 9. Edge cases

### 1. YAML is a superset of JSON (mostly).

### 2. YAML 1.1 and 1.2 differ in boolean handling.

### 3. `safe_load` returns plain Python types only.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JSON | Alternative |
| tomllib | Stricter alternative |
| configparser | Simpler alternative |
| Pickle Security | Similar code-execution risk |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand YAML basics and its risks.
- [ ] I use `safe_load`.
