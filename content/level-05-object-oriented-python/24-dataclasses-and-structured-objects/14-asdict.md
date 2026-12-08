---
title: "asdict()"
type: python-function
level: 5
topic: 24
tags: [asdict]
---

## 1. What is it?

**`dataclasses.asdict(obj)` converts a dataclass instance into a dictionary of its fields. It works recursively and copies the data.**

```python
from dataclasses import dataclass, asdict

@dataclass
class Address:
    city: str

@dataclass
class Person:
    name: str
    address: Address
    tags: list

p = Person("Asha", Address("Delhi"), ["a", "b"])
print(asdict(p))
```

```text
{'name': 'Asha', 'address': {'city': 'Delhi'}, 'tags': ['a', 'b']}
```

---

## 2. Why does it exist?

Dictionaries are the common format for JSON, databases and APIs. `asdict` gives a safe, nested conversion in one call.

---

## 3. When should I use it?

Use it to serialise dataclasses (with `json.dumps`), to log objects, and to pass data to code that expects dictionaries.

---

## 4. How does it work?

### What it does

1. For each field of the dataclass, take its value.
2. If the value is a dataclass, convert it recursively.
3. Lists, tuples, dicts are rebuilt recursively.
4. Everything else is **deep-copied**.

### Independent copy

```python
d = asdict(p)
d["tags"].append("z")
print(p.tags)
```

```text
['a', 'b']
```

### With JSON

```python
import json
print(json.dumps(asdict(p)))
```

```text
{"name": "Asha", "address": {"city": "Delhi"}, "tags": ["a", "b"]}
```

### Custom dict type

```python
from collections import OrderedDict
print(type(asdict(p, dict_factory=OrderedDict)).__name__)
```

```text
OrderedDict
```

### What is excluded

`InitVar` pseudo-fields and `ClassVar` variables are not included; fields with `repr=False` still are.

---

## 5. Syntax and rules

```python
asdict(obj, *, dict_factory=dict)
```

---

## 6. Parameters and return values

- `obj`: a dataclass **instance** (not the class).
- `dict_factory`: callable that builds the result from a list of `(name, value)` pairs.
- Returns a dict.

---

## 7. My practical examples

### Example 1: Shallow version with vars

```python
print(vars(p)["address"])
```

```text
Address(city='Delhi')
```

### Example 2: Passing a class fails

```python
asdict(Person)
```

```text
TypeError: asdict() should be called on dataclass instances
```

### Example 3: Dict keys in field order

```python
print(list(asdict(p)))
```

```text
['name', 'address', 'tags']
```

### Example 4: Practice

Create a dataclass holding a list of other dataclasses and convert it to JSON text.

---

## 8. Common mistakes

### Mistake 1: Calling it on the class.

`asdict(Person)` raises `TypeError: asdict() should be called on dataclass instances`.

### Mistake 2: Expecting dates or sets to be JSON-ready.

`asdict` keeps them as they are; `json.dumps` will fail on `datetime` or `set`. Convert them with a `default=` function.

### Mistake 3: Expecting a shallow copy.

It deep-copies values, which can be slow for large objects. Use `vars(obj)` for a shallow dictionary.

### Mistake 4: Forgetting nested conversion.

`vars(obj)` leaves nested dataclasses as objects; only `asdict` converts them.

---

## 9. Edge cases

### 1. Custom classes inside are deep-copied.

Objects without special handling are copied with `copy.deepcopy`, which may fail for unusual objects.

### 2. Order.

Keys follow the field order.

### 3. Round trip.

There is no built-in `from_dict`; use `Class(**d)` for flat data.

### 4. Frozen classes.

Work normally.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| astuple() | Tuple version |
| replace() | Copy with changes |
| json module | Serialisation |
| Dataclass Fields | What is included |
| __dict__ | Shallow alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can convert nested dataclasses to dictionaries and JSON.
- [ ] I can explain deep versus shallow conversion.
