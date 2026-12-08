---
title: "Deserialization"
type: python-concept
level: 4
topic: 20
tags: [deserialization]
---

## 1. What is it?

**Deserialization means converting stored or transmitted data (text or bytes) back into Python objects.**

```python
import json

text = '{"name": "Asha", "age": 21}'
data = json.loads(text)
print(data["name"], type(data))
```

Output:

```text
Asha <class 'dict'>
```

---

## 2. Why does it exist?

Stored data is only useful when programs can read it back into usable objects.

---

## 3. When should I use it?

Use it when loading configuration, reading API responses, restoring saved state and processing files.

---

## 4. How does it work?

### Steps

1. Read the text or bytes.
2. Parse them with the matching library (`json.loads`, `csv.reader`, `pickle.loads`).
3. Validate the result (keys, types, ranges).
4. Convert to your own classes if needed.

### Validate!

```python
import json

def load_user(text):
    data = json.loads(text)
    if not isinstance(data, dict) or "name" not in data:
        raise ValueError("invalid user record")
    return data
```

### Type changes

JSON gives `dict`, `list`, `str`, `int`, `float`, `bool`, `None`. A `datetime` saved as a string comes back as a string; you must convert it.

```python
from datetime import datetime
data = {"when": "2025-08-05T10:30:00"}
data["when"] = datetime.fromisoformat(data["when"])
```

### Errors

`json.JSONDecodeError`, `csv.Error`, `pickle.UnpicklingError`, `UnicodeDecodeError`.

### Security

Never deserialize untrusted data with formats that can run code (pickle, unsafe YAML loaders).

---

## 5. Syntax and rules

```text
json.loads()   json.load()   pickle.loads()   csv.reader()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parse

```python
import json
print(json.loads("[1, 2, 3]"))
```

### Example 2: Bad data

```python
import json
try:
    json.loads("{bad json}")
except json.JSONDecodeError as e:
    print("invalid:", e.msg)
```

### Example 3: Convert dates

```python
from datetime import date
d = date.fromisoformat("2025-08-05")
print(d.year)
```

### Example 4: Practice

Load a JSON string, validate that required keys exist and raise a clear error if not.

---

## 8. Common mistakes

### Mistake 1: Trusting input without validation.

### Mistake 2: Forgetting type conversions.

### Mistake 3: Using unsafe loaders.

---

## 9. Edge cases

### 1. Round trips may not restore exact types.

### 2. Big numbers may lose precision.

### 3. Encoding must match.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Serialization | The reverse |
| json Module | `loads`/`load` |
| Custom JSON Decoders | Convert types |
| Pickle Security | Risks |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can load data with validation.
- [ ] I know the type conversion limits.
