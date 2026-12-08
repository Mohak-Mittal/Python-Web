---
title: "__setattr__()"
type: python-method
level: 5
topic: 23
tags: [setattr]
---

## 1. What is it?

**`__setattr__(self, name, value)` is called every time you assign an attribute: `obj.name = value`.**

```python
class Logged:
    def __setattr__(self, name, value):
        print(f"set {name} = {value!r}")
        super().__setattr__(name, value)

o = Logged()
o.x = 5
print(o.x)
```

```text
set x = 5
5
```

---

## 2. Why does it exist?

It is the one place to validate, convert, track or block every assignment.

---

## 3. When should I use it?

Use it for read-only objects, change tracking, validation across all fields, and observers. For a single field, a property is simpler.

---

## 4. How does it work?

### Always finish with `super().__setattr__`

Writing `self.name = value` inside `__setattr__` would recurse infinitely.

### Read-only after creation

```python
class Frozen:
    def __init__(self, x):
        object.__setattr__(self, "x", x)
    def __setattr__(self, name, value):
        raise AttributeError("object is frozen")

f = Frozen(1)
print(f.x)
```

```text
1
```

```python
f.x = 2
```

```text
AttributeError: object is frozen
```

### Change tracking

```python
class Tracked:
    def __init__(self): self.__dict__["changes"] = []
    def __setattr__(self, name, value):
        self.changes.append(name)
        super().__setattr__(name, value)

t = Tracked()
t.a = 1; t.b = 2; t.a = 3
print(t.changes)
```

```text
['a', 'b', 'a']
```

### Converting types

```python
class Upper:
    def __setattr__(self, name, value):
        if isinstance(value, str):
            value = value.upper()
        super().__setattr__(name, value)

u = Upper(); u.name = "asha"
print(u.name)
```

```text
ASHA
```

---

## 5. Syntax and rules

```python
def __setattr__(self, name, value):
    super().__setattr__(name, value)
```

---

## 6. Parameters and return values

- `name`: attribute name; `value`: the object to store. Returns nothing.

---

## 7. My practical examples

### Example 1: Validation of all numeric fields

```python
class Positive:
    def __setattr__(self, name, value):
        if isinstance(value, (int, float)) and value < 0:
            raise ValueError(f"{name} must be >= 0")
        super().__setattr__(name, value)

p = Positive(); p.age = 5
print(p.age)
```

```text
5
```

### Example 2: Invalid

```python
p.age = -1
```

```text
ValueError: age must be >= 0
```

### Example 3: Dataclass frozen does it

```python
from dataclasses import dataclass, FrozenInstanceError

@dataclass(frozen=True)
class P:
    x: int

try:
    P(1).x = 2
except FrozenInstanceError as e:
    print(type(e).__name__)
```

```text
FrozenInstanceError
```

### Example 4: Practice

Create a class that rejects attributes not listed in `ALLOWED` to catch typos.

---

## 8. Common mistakes

### Mistake 1: Assigning with `self.x = v` inside it.

That calls `__setattr__` again forever. Use `super().__setattr__` or `object.__setattr__`.

### Mistake 2: Forgetting to store the value.

If you only validate and return, the attribute never gets set.

### Mistake 3: Setting attributes in `__init__` of a frozen class.

Your own `__setattr__` blocks `__init__`; use `object.__setattr__` there.

### Mistake 4: Forgetting properties.

Properties are data descriptors; `super().__setattr__` correctly calls their setters, but writing to `__dict__` directly would bypass them.

---

## 9. Edge cases

### 1. `__dict__` writes bypass it.

`obj.__dict__['x'] = 1` does not call `__setattr__`.

### 2. `setattr()` calls it.

So does `+=` on attributes (get, then set).

### 3. Slots and `__setattr__`.

Works, but attribute names must exist in `__slots__`.

### 4. Performance.

Every assignment pays the extra Python-level call.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getattribute__() | Reads |
| __delattr__() | Deletes |
| Properties | Per-attribute |
| setattr() | Built-in |
| Dataclasses | `frozen=True` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate or freeze attributes with `__setattr__`.
- [ ] I can use `object.__setattr__` safely.
