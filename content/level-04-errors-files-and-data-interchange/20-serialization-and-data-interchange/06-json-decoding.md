---
title: "JSON Decoding"
type: python-concept
level: 4
topic: 20
tags: [json-decoding]
---

## 1. What is it?

**JSON decoding converts a JSON string into Python objects using `json.loads()` (or from a file with `json.load()`).**

```python
import json

obj = json.loads('{"a": [1, 2, {"b": null}], "ok": true}')
print(obj)
```

Output:

```text
{'a': [1, 2, {'b': None}], 'ok': True}
```

---

## 2. Why does it exist?

To use data from files and APIs you must turn text back into Python objects.

---

## 3. When should I use it?

Use it for API responses, configuration files and stored data.

---

## 4. How does it work?

### Type conversion

| JSON | Python |
|---|---|
| object | `dict` |
| array | `list` |
| string | `str` |
| number | `int` or `float` |
| `true`/`false` | `True`/`False` |
| `null` | `None` |

### Options

```python
json.loads(text, parse_float=Decimal)      # exact decimals
json.loads(text, parse_int=int)
json.loads(text, object_hook=func)         # transform each dict
json.loads(text, object_pairs_hook=OrderedDict)
```

### Errors

```python
try:
    json.loads('{"a": }')
except json.JSONDecodeError as e:
    print(e.msg, e.pos, e.lineno, e.colno)
```

### Handling bytes

```python
json.loads(b'{"x": 1}')           # UTF-8/16/32 detected
```

### Streaming many values

```python
dec = json.JSONDecoder()
obj, end = dec.raw_decode('{"a":1} extra')
```

### Validate the structure

JSON is parsed without checking your schema. Verify keys and types, or use libraries like `jsonschema` or `pydantic`.

---

## 5. Syntax and rules

```text
json.loads(s, *, object_hook=None, parse_float=None, parse_int=None, object_pairs_hook=None)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Nested

```python
import json
data = json.loads('{"user": {"name": "Asha", "tags": ["a", "b"]}}')
print(data["user"]["tags"][1])
```

### Example 2: Decimal

```python
from decimal import Decimal
print(json.loads('{"p": 9.99}', parse_float=Decimal))
```

### Example 3: Error

```python
try:
    json.loads("[1, 2,]")
except json.JSONDecodeError as e:
    print("line", e.lineno)
```

### Example 4: Practice

Parse a JSON array of objects and print the names of those whose `age` is above 18.

---

## 8. Common mistakes

### Mistake 1: Not catching `JSONDecodeError`.

### Mistake 2: Assuming key presence.

### Mistake 3: Float precision for money.

---

## 9. Edge cases

### 1. Large integers become Python `int` (exact).

### 2. Duplicate keys: last wins.

### 3. `object_hook` is called for each dict.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JSON Encoding | The reverse |
| Custom JSON Decoders | Hooks |
| json Module | Functions |
| Deserialization | Concept |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can decode JSON and handle errors.
- [ ] I know `object_hook` and `parse_float`.
