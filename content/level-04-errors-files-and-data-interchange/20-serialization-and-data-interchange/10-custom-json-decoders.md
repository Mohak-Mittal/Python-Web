---
title: "Custom JSON Decoders"
type: python-concept
level: 4
topic: 20
tags: [custom-json-decoders]
---

## 1. What is it?

**A custom JSON decoder turns generic JSON data back into richer Python types, for example strings into dates or dicts into objects. It uses `object_hook` or a `JSONDecoder` subclass.**

```python
import json
from datetime import datetime

def hook(d):
    if "when" in d:
        d["when"] = datetime.fromisoformat(d["when"])
    return d

data = json.loads('{"when": "2025-08-05T10:30:00"}', object_hook=hook)
print(type(data["when"]).__name__)
```

Output:

```text
datetime
```

---

## 2. Why does it exist?

JSON has no date or custom type. Decoding hooks restore the structure your program expects.

---

## 3. When should I use it?

Use hooks to rebuild dates, decimals, enums and your own classes.

---

## 4. How does it work?

### Hooks

| Hook | Called for |
|---|---|
| `object_hook(d)` | every decoded JSON object (dict) |
| `object_pairs_hook(pairs)` | every object, with list of pairs (keeps order/duplicates) |
| `parse_float`, `parse_int`, `parse_constant` | numbers and constants |

```python
from decimal import Decimal
json.loads('{"p": 1.10}', parse_float=Decimal)
```

### Tagged objects

```python
def encode(o):
    if isinstance(o, complex):
        return {"__complex__": [o.real, o.imag]}
    raise TypeError

def decode(d):
    if "__complex__" in d:
        return complex(*d["__complex__"])
    return d

text = json.dumps(3 + 4j, default=encode)
print(json.loads(text, object_hook=decode))      # (3+4j)
```

### Classes

```python
class User:
    def __init__(self, name, age): self.name, self.age = name, age

def to_user(d):
    return User(**d) if set(d) == {"name", "age"} else d
```

### Duplicates

```python
json.loads('{"a":1,"a":2}', object_pairs_hook=lambda p: p)   # [('a', 1), ('a', 2)]
```

### Security

Decode only known types; never build arbitrary classes from names found in data.

---

## 5. Syntax and rules

```text
json.loads(s, object_hook=func)   json.JSONDecoder(object_hook=...)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Date hook

```python
import json
from datetime import date
def hook(d):
    return {k: date.fromisoformat(v) if k == "day" else v for k, v in d.items()}
print(json.loads('{"day": "2025-08-05"}', object_hook=hook))
```

### Example 2: Decimal

```python
from decimal import Decimal
print(json.loads('[1.5, 2.25]', parse_float=Decimal))
```

### Example 3: Pairs

```python
print(json.loads('{"a":1,"a":2}', object_pairs_hook=lambda p: p))
```

### Example 4: Practice

Round-trip a `set` through JSON using a tagged object and decode hook.

---

## 8. Common mistakes

### Mistake 1: Decoding arbitrary class names from data.

### Mistake 2: Hooks that always return `None`.

### Mistake 3: Assuming types survive without hooks.

---

## 9. Edge cases

### 1. `object_hook` runs bottom-up (inner objects first).

### 2. The hook must return the object to use.

### 3. `JSONDecoder.raw_decode` parses prefixes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Custom JSON Encoders | The other direction |
| JSON Decoding | Basics |
| dataclasses | Alternative for models |
| pydantic | Third-party validation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can decode JSON into custom types.
- [ ] I know the hook options.
