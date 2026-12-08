---
title: "field()"
type: python-function
level: 5
topic: 24
tags: [field]
---

## 1. What is it?

**`field()` customises one dataclass field: its default, whether it appears in `__init__`, `repr`, comparisons and hashing, and extra metadata.**

```python
from dataclasses import dataclass, field

@dataclass
class User:
    name: str
    password: str = field(repr=False)
    tags: list = field(default_factory=list)
    id: int = field(init=False, default=0)

u = User("Asha", "secret")
print(u)
```

```text
User(name='Asha', tags=[], id=0)
```

---

## 2. Why does it exist?

Not every field behaves the same. A password should not be printed, an id should not be passed by the caller, and a list needs a fresh default. `field()` makes these choices explicit.

---

## 3. When should I use it?

Use it whenever a field needs behaviour other than the defaults.

---

## 4. How does it work?

### Parameters

| Parameter | Default | Meaning |
|---|---|---|
| `default` | MISSING | simple default value |
| `default_factory` | MISSING | callable creating the default |
| `init` | True | include in `__init__` |
| `repr` | True | include in `repr` |
| `hash` | None | include in hash (None uses `compare`) |
| `compare` | True | include in `==` and ordering |
| `metadata` | None | read-only mapping for your own use |
| `kw_only` | MISSING | keyword-only (3.10+) |

### Hide from comparison

```python
@dataclass
class Record:
    id: int
    updated: str = field(compare=False)

print(Record(1, "Mon") == Record(1, "Tue"))
```

```text
True
```

### Metadata

```python
from dataclasses import fields
@dataclass
class Form:
    age: int = field(default=0, metadata={"min": 0, "max": 120})
print(fields(Form)[0].metadata["max"])
```

```text
120
```

### Fields not in `__init__`

`init=False` fields need a default or must be set in `__post_init__`.

---

## 5. Syntax and rules

```python
name: type = field(default=..., repr=False, compare=True, metadata={...})
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Excluded from init

```python
@dataclass
class Order:
    items: list
    total: float = field(init=False)
    def __post_init__(self): self.total = sum(self.items)

print(Order([1, 2, 3]))
```

```text
Order(items=[1, 2, 3], total=6)
```

### Example 2: Cannot pass init=False field

```python
Order([1], total=5)
```

```text
TypeError: Order.__init__() got an unexpected keyword argument 'total'
```

### Example 3: Keyword-only field

```python
@dataclass
class Conn:
    host: str
    port: int = field(default=80, kw_only=True)
print(Conn("x.com", port=8080))
```

```text
Conn(host='x.com', port=8080)
```

### Example 4: Practice

Create a `Session` with a hidden `token` (repr=False), a `last_seen` ignored in comparisons and an `id` set in `__post_init__`.

---

## 8. Common mistakes

### Mistake 1: Using `field()` without any argument.

`x: int = field()` makes `x` required, but there is no point; write `x: int`.

### Mistake 2: Giving both `default` and `default_factory`.

`ValueError: cannot specify both default and default_factory`.

### Mistake 3: Forgetting to set `init=False` fields.

If no default and no `__post_init__`, the attribute is never created and reading it raises `AttributeError`.

### Mistake 4: Excluding from `compare` but including in `hash`.

Equal objects must have equal hashes. If a field is out of `compare`, also keep it out of `hash`.

---

## 9. Edge cases

### 1. `metadata` is wrapped in a read-only mapping.

`MappingProxyType` prevents changes.

### 2. Field order with `init=False`.

These fields still take a position in the field list but not in `__init__`.

### 3. `hash=None` follows `compare`.

That is the default and usually right.

### 4. `field()` returns a `Field` object.

Dataclasses replace it with the default value (or remove it) after processing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| default_factory | Factory default |
| Dataclass Fields | Field rules |
| __post_init__() | Set derived values |
| kw_only=True | Keyword-only |
| InitVar | Init-only values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can customise fields with `field()`.
- [ ] I can explain `compare`, `repr` and `init` options.
