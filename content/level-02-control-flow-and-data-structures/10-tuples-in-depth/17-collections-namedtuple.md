---
title: "collections.namedtuple"
type: python-concept
level: 2
topic: 10
tags: [collections-namedtuple]
---

## 1. What is it?

**`collections.namedtuple()` is the factory function that creates a new tuple subclass with named fields.**

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
print(Point(1, 2))
```

Output:

```text
Point(x=1, y=2)
```

---

## 2. Why does it exist?

It builds a lightweight record class in one line, with no class body needed.

---

## 3. When should I use it?

Use it for simple immutable records. Use `typing.NamedTuple` when you want type hints and a class body.

---

## 4. How does it work?

### Signature

```text
namedtuple(typename, field_names, *, rename=False, defaults=None, module=None)
```

- `typename`: name of the new class (should match the variable name).
- `field_names`: list/tuple of names, or a string separated by spaces or commas.
- `rename=True`: replace invalid names (keywords, duplicates) with `_0`, `_1`.
- `defaults`: default values for the **rightmost** fields.

```python
from collections import namedtuple

A = namedtuple("A", "x y z", defaults=[0, 0])
print(A(1))                          # A(x=1, y=0, z=0)

B = namedtuple("B", ["name", "class"], rename=True)
print(B._fields)                     # ('name', '_1')
```

### Methods and attributes

| Name | Meaning |
|---|---|
| `_make(iterable)` | Create from an iterable (class method) |
| `_asdict()` | Convert to a dict |
| `_replace(**kw)` | New instance with changed fields |
| `_fields` | Tuple of field names |
| `_field_defaults` | Dict of defaults |

### Add methods by subclassing

```python
class Vec(namedtuple("Vec", "x y")):
    __slots__ = ()
    def length(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

print(Vec(3, 4).length())            # 5.0
```

---

## 5. Syntax and rules

```text
namedtuple(typename, field_names, rename=False, defaults=None)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `typename` | Name of the class |
| `field_names` | Field names (list or text) |
| `rename` | Auto-fix invalid names |
| `defaults` | Defaults for the rightmost fields |

Returns a new class.

---

## 7. My practical examples

### Example 1: Basic

```python
from collections import namedtuple
City = namedtuple("City", "name country population")
c = City("Delhi", "India", 32_000_000)
print(c.name, c.population)
```

### Example 2: From a CSV row

```python
row = ["Ravi", "21"]
Person = namedtuple("Person", "name age")
p = Person._make(row)
print(p)
```

### Example 3: Update and export

```python
p2 = p._replace(age="22")
print(p2._asdict())
```

### Example 4: Practice

Create an `Item` named tuple with `name`, `price`, `qty` (default 1) and compute totals for a list.

---

## 8. Common mistakes

### Mistake 1: Different class name and variable name

Confusing in reprs.

### Mistake 2: Defaults on the wrong side

They apply to the rightmost fields.

### Mistake 3: Expecting mutability.

---

## 9. Edge cases

### 1. Field names cannot start with an underscore.

### 2. Instances take as little memory as tuples.

### 3. Pickle works if the class is defined at module level.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Named Tuples | Concept |
| typing.NamedTuple | Class syntax |
| dataclasses | Mutable records |
| dict | `_asdict()` conversion |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create named tuples with defaults.
- [ ] I know the helper methods.
