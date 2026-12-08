---
title: "JSON"
type: python-concept
level: 4
topic: 20
tags: [json]
---

## 1. What is it?

**JSON (JavaScript Object Notation) is a lightweight text format for data. It is readable by humans and supported by almost every programming language.**

```json
{
  "name": "Asha",
  "age": 21,
  "skills": ["Python", "SQL"],
  "active": true,
  "address": null
}
```

---

## 2. Why does it exist?

It is the standard for web APIs, configuration files and data exchange.

---

## 3. When should I use it?

Use JSON when data must be shared between systems or languages and consists of simple types.

---

## 4. How does it work?

### Types

| JSON | Python |
|---|---|
| object `{}` | `dict` |
| array `[]` | `list` |
| string `"..."` | `str` |
| number `1`, `1.5` | `int`, `float` |
| `true`, `false` | `True`, `False` |
| `null` | `None` |

### Rules

- Keys must be strings in double quotes.
- Strings use **double** quotes only.
- No comments.
- No trailing commas.
- No `NaN`/`Infinity` (Python allows them by default but strict JSON does not).
- Whitespace is optional.

### Valid vs invalid

```text
{"a": 1}          valid
{'a': 1}          invalid (single quotes)
{"a": 1,}         invalid (trailing comma)
{a: 1}            invalid (unquoted key)
```

### Related formats

JSON Lines (`.jsonl`): one JSON value per line, handy for logs and large datasets.

### MIME type

`application/json`.

---

## 5. Syntax and rules

```text
{ "key": value, ... }    [ value, ... ]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Python to JSON

```python
import json
print(json.dumps({"ok": True, "n": None}))
```

### Example 2: Invalid JSON

```python
import json
for text in ["{'a': 1}", '{"a": 1,}']:
    try:
        json.loads(text)
    except json.JSONDecodeError:
        print("invalid:", text)
```

### Example 3: JSON Lines

```python
import json
lines = ['{"a": 1}', '{"a": 2}']
print([json.loads(l)["a"] for l in lines])
```

### Example 4: Practice

Write a small JSON document for a book with title, authors (list) and a published flag.

---

## 8. Common mistakes

### Mistake 1: Single quotes.

### Mistake 2: Trailing commas.

### Mistake 3: Comments in JSON.

---

## 9. Edge cases

### 1. Python dict keys that are not strings are converted (`1` becomes `"1"`).

### 2. Duplicate keys: the last wins in Python.

### 3. Large integers may lose precision in other languages.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| json Module | Python tools |
| JSON Files | Reading/writing |
| JSON Formatting | Pretty printing |
| XML | Older alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write valid JSON.
- [ ] I know the type mapping.
