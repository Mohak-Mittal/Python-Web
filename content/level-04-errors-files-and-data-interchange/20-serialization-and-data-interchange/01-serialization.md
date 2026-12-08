---
title: "Serialization"
type: python-concept
level: 4
topic: 20
tags: [serialization]
---

## 1. What is it?

**Serialization means converting data in memory (lists, dicts, objects) into a format that can be saved to a file, sent over a network or stored in a database.**

```python
import json

data = {"name": "Asha", "scores": [90, 85]}
text = json.dumps(data)
print(text)
```

Output:

```text
{"name": "Asha", "scores": [90, 85]}
```

---

## 2. Why does it exist?

Memory is temporary and private to one program. To save data between runs or share it between programs and languages, it must become bytes or text.

---

## 3. When should I use it?

Use it for saving settings and results, APIs, caches, messages between services and data exchange.

---

## 4. How does it work?

### Common formats

| Format | Type | Best for | Safe from untrusted data? |
|---|---|---|---|
| JSON | text | APIs, configs, web | yes |
| CSV / TSV | text | tables, spreadsheets | yes |
| XML | text | documents, older APIs | mostly |
| TOML / INI / YAML | text | configuration | yes (safe loaders) |
| Pickle | binary | Python objects | **no** |
| `marshal`, `shelve` | binary | Python internals, simple stores | no |
| Protocol Buffers, MessagePack | binary | fast, compact | yes |

### Choosing

- Talking to other languages/systems: **JSON** (or CSV for tables).
- Python-only object storage: **pickle** (trusted data only).
- Configuration written by humans: **TOML**/INI/YAML.

### Round trip

```python
text = json.dumps({"a": [1, 2, 3]})      # serialize
back = json.loads(text)                  # deserialize
print(back == {"a": [1, 2, 3]})
```

### Not everything can be serialized

Open files, sockets, locks and lambdas have no sensible stored form.

---

## 5. Syntax and rules

```text
object  ->  text/bytes   (serialize / dump)
text/bytes  ->  object   (deserialize / load)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: JSON string

```python
import json
print(json.dumps([1, "two", None]))
```

### Example 2: Round trip

```python
import json
x = {"k": [1, 2]}
print(json.loads(json.dumps(x)) == x)
```

### Example 3: Not serializable

```python
import json
try:
    json.dumps({1, 2})
except TypeError as e:
    print(e)
```

### Example 4: Practice

Serialize a dictionary to JSON and to CSV-style text and compare.

---

## 8. Common mistakes

### Mistake 1: Using pickle for untrusted data.

### Mistake 2: Assuming all objects serialize.

### Mistake 3: Mixing text and binary modes.

---

## 9. Edge cases

### 1. Formats differ in which types they support.

### 2. Key order and precision may change.

### 3. Versioning matters for long-lived data.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Deserialization | The reverse |
| JSON | Common format |
| Pickle | Python-specific format |
| CSV | Tabular format |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain serialization and name common formats.
- [ ] I can choose a suitable format.
