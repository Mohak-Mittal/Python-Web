---
title: "json Module"
type: python-concept
level: 4
topic: 20
tags: [json-module]
---

## 1. What is it?

**The `json` module is Python's standard library for reading and writing JSON. Its main functions are `dumps`, `loads`, `dump` and `load`.**

```python
import json

data = {"a": 1, "b": [True, None]}
s = json.dumps(data)          # Python -> JSON string
back = json.loads(s)          # JSON string -> Python
```

---

## 2. Why does it exist?

It is built in, fast enough for most uses and follows the JSON standard.

---

## 3. When should I use it?

Use it for all JSON work. For huge data consider streaming parsers or faster third-party libraries.

---

## 4. How does it work?

### The four functions

| Function | From | To |
|---|---|---|
| `json.dumps(obj)` | object | string |
| `json.loads(s)` | string/bytes | object |
| `json.dump(obj, fp)` | object | file |
| `json.load(fp)` | file | object |

(The "s" means **string**.)

### Key options

```python
json.dumps(obj,
    indent=2,              # pretty print
    sort_keys=True,        # stable key order
    ensure_ascii=False,    # keep Unicode as is
    separators=(",", ":"), # compact
    default=str)           # function for unknown types
```

### Errors

```python
import json
try:
    json.loads("{oops")
except json.JSONDecodeError as e:
    print(e.msg, e.lineno, e.colno)
```

### Command line

```text
python -m json.tool file.json         # pretty print / validate
```

### Classes

`json.JSONEncoder`, `json.JSONDecoder` for customisation.

### Performance

C accelerators are used automatically.

---

## 5. Syntax and rules

```text
json.dumps / json.loads / json.dump / json.load
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Pretty print

```python
import json
print(json.dumps({"b": 1, "a": [1, 2]}, indent=2, sort_keys=True))
```

### Example 2: Compact

```python
print(json.dumps({"a": 1, "b": 2}, separators=(",", ":")))
```

### Example 3: Unicode

```python
print(json.dumps({"city": "दिल्ली"}, ensure_ascii=False))
```

### Example 4: Practice

Load a JSON string and print the sum of the numbers in a list inside it.

---

## 8. Common mistakes

### Mistake 1: Mixing up `dump` and `dumps`.

### Mistake 2: Forgetting `ensure_ascii=False` for readable Unicode.

### Mistake 3: Loading huge files at once.

---

## 9. Edge cases

### 1. `loads` accepts `str`, `bytes` and `bytearray`.

### 2. Keys are strings; other key types convert (or raise `TypeError`).

### 3. `NaN` and `Infinity` are allowed unless `allow_nan=False`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JSON | The format |
| JSON Encoding / Decoding | Details |
| Custom JSON Encoders | `default`, `JSONEncoder` |
| JSON Files | Files |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use the four json functions.
- [ ] I know the key options.
