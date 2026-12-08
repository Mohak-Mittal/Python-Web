---
title: "Custom JSON Encoders"
type: python-concept
level: 4
topic: 20
tags: [custom-json-encoders]
---

## 1. What is it?

**A custom JSON encoder lets `json.dumps` handle types it does not know, such as `datetime`, `Decimal`, sets and your own classes.**

```python
import json
from datetime import datetime

class Encoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, datetime):
            return obj.isoformat()
        if isinstance(obj, set):
            return sorted(obj)
        return super().default(obj)

print(json.dumps({"when": datetime(2025, 8, 5), "tags": {"b", "a"}}, cls=Encoder))
```

---

## 2. Why does it exist?

Real data contains types that JSON does not have. A custom encoder defines how they are stored.

---

## 3. When should I use it?

Use for dates, decimals, enums, dataclasses and domain objects.

---

## 4. How does it work?

### Two ways

```python
# 1) default= function
json.dumps(obj, default=str)

def to_json(o):
    if hasattr(o, "isoformat"):
        return o.isoformat()
    raise TypeError(f"Cannot serialize {type(o).__name__}")
json.dumps(obj, default=to_json)

# 2) subclass JSONEncoder (cls=)
class MyEncoder(json.JSONEncoder):
    def default(self, o): ...
```

### Rules

- `default(o)` is called only for objects JSON cannot encode.
- It must return something encodable (a dict, list, string, number), or raise `TypeError`.

### Dataclasses

```python
from dataclasses import dataclass, asdict

@dataclass
class User:
    name: str
    age: int

print(json.dumps(User("Asha", 21), default=asdict))
```

### Tagged objects (to restore later)

```python
def default(o):
    if isinstance(o, complex):
        return {"__complex__": True, "real": o.real, "imag": o.imag}
    raise TypeError
```

### Decimal

```python
from decimal import Decimal
json.dumps({"p": Decimal("1.10")}, default=str)      # string keeps exactness
```

---

## 5. Syntax and rules

```text
json.dumps(obj, default=func)
class E(json.JSONEncoder): def default(self, o): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Dates

```python
import json, datetime
print(json.dumps({"d": datetime.date(2025, 1, 2)}, default=lambda o: o.isoformat()))
```

### Example 2: Class

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
print(json.dumps(Point(1, 2), default=lambda o: o.__dict__))
```

### Example 3: Enum

```python
from enum import Enum
class Color(Enum):
    RED = 1
print(json.dumps({"c": Color.RED}, default=lambda o: o.name))
```

### Example 4: Practice

Write an encoder for a class `Money(amount, currency)` that produces a JSON object.

---

## 8. Common mistakes

### Mistake 1: Not raising `TypeError` for unknown types.

### Mistake 2: Returning non-serializable objects.

### Mistake 3: Losing type information (cannot decode back).

---

## 9. Edge cases

### 1. `default` is used recursively for returned values.

### 2. Subclasses can override `encode` and `iterencode`.

### 3. Keys must still be strings.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Custom JSON Decoders | The other direction |
| JSON Encoding | Defaults |
| dataclasses | `asdict` |
| Operator Overloading (Level 01) | Special methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write custom JSON encoders.
- [ ] I use `default=` and `JSONEncoder`.
