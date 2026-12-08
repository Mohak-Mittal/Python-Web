---
title: "JSON Encoding"
type: python-concept
level: 4
topic: 20
tags: [json-encoding]
---

## 1. What is it?

**JSON encoding converts a Python object to a JSON string using `json.dumps()` (or to a file with `json.dump()`).**

```python
import json

print(json.dumps({"name": "Asha", "tags": ("a", "b"), "ok": True, "x": None}))
```

Output:

```text
{"name": "Asha", "tags": ["a", "b"], "ok": true, "x": null}
```

---

## 2. Why does it exist?

Python data must become valid JSON before it can be saved or sent.

---

## 3. When should I use it?

Use it for API requests, saving data and logging structured events.

---

## 4. How does it work?

### Type conversion

| Python | JSON |
|---|---|
| `dict` | object |
| `list`, `tuple` | array |
| `str` | string |
| `int`, `float` | number |
| `True` / `False` | `true` / `false` |
| `None` | `null` |

### Not supported by default

`set`, `bytes`, `datetime`, `Decimal`, custom classes, `complex` raise `TypeError`:

```python
import json
from datetime import date
try:
    json.dumps({"d": date.today()})
except TypeError as e:
    print(e)
```

### Fixes

```python
print(json.dumps({"d": date(2025, 8, 5)}, default=str))     # string form
print(json.dumps({"s": sorted({3, 1, 2})}))                 # convert sets
```

### Non-string keys

```python
print(json.dumps({1: "a", 2.5: "b", None: "c"}))   # keys become "1", "2.5", "null"
# tuple keys raise TypeError (use skipkeys=True to skip)
```

### Unicode

```python
print(json.dumps("é"))                       # "\u00e9"
print(json.dumps("é", ensure_ascii=False))   # "é"
```

### Special floats

```python
print(json.dumps(float("nan")))              # NaN (not valid strict JSON)
```

---

## 5. Syntax and rules

```text
json.dumps(obj, *, indent, sort_keys, ensure_ascii, default, separators, allow_nan)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Types

```python
import json
print(json.dumps({"t": (1, 2), "f": 1.5, "b": False}))
```

### Example 2: default

```python
from decimal import Decimal
print(json.dumps({"price": Decimal("9.99")}, default=float))
```

### Example 3: Sort

```python
print(json.dumps({"b": 1, "a": 2}, sort_keys=True))
```

### Example 4: Practice

Encode a dictionary containing a date and a set by using a `default` function.

---

## 8. Common mistakes

### Mistake 1: Forgetting that tuples become lists.

### Mistake 2: Unsupported types.

### Mistake 3: Non-string keys.

---

## 9. Edge cases

### 1. `indent` makes pretty output.

### 2. Floats use shortest repr.

### 3. Circular references raise `ValueError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JSON Decoding | The reverse |
| Custom JSON Encoders | More control |
| json Module | Overview |
| JSON Formatting | Options |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can encode Python data to JSON.
- [ ] I can handle unsupported types.
