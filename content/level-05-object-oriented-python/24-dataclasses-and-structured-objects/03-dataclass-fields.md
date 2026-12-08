---
title: "Dataclass Fields"
type: python-concept
level: 5
topic: 24
tags: [dataclass-fields]
---

## 1. What is it?

**A dataclass field is a class variable with a type annotation. Each annotated name becomes a parameter of `__init__` and part of `repr`, `eq` and comparison.**

```python
from dataclasses import dataclass, fields

@dataclass
class Item:
    name: str
    price: float
    qty: int = 1
    note = "not a field"          # no annotation: plain class attribute

print([f.name for f in fields(Item)])
print(Item("pen", 2.5))
```

```text
['name', 'price', 'qty']
Item(name='pen', price=2.5, qty=1)
```

---

## 2. Why does it exist?

Declaring fields by annotation gives you a short, readable schema for your data.

---

## 3. When should I use it?

Declare a field for every value an instance should carry. Use `ClassVar` for shared constants, and `InitVar` for init-only inputs.

---

## 4. How does it work?

### Rules

1. Order of annotations = order of `__init__` parameters.
2. A field without a default cannot follow one with a default.
3. `ClassVar[...]` annotations are ignored as fields.
4. Defaults can be plain values or `field(...)` objects.

### Field information

```python
from dataclasses import MISSING
for f in fields(Item):
    print(f.name, f.type.__name__, "required" if f.default is MISSING else f.default)
```

```text
name str required
price float required
qty int 1
```

(`dataclasses.MISSING` appears as the default for required fields.)

### Ordering rule error

```python
@dataclass
class Bad:
    a: int = 0
    b: int
```

```text
TypeError: non-default argument 'b' follows default argument
```

### ClassVar

```python
from typing import ClassVar
@dataclass
class Counter:
    count: ClassVar[int] = 0
    name: str = "c"

print([f.name for f in fields(Counter)], Counter.count)
```

```text
['name'] 0
```

---

## 5. Syntax and rules

```python
@dataclass
class C:
    required: int
    optional: int = 0
    shared: ClassVar[int] = 5
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Field metadata

```python
from dataclasses import field
@dataclass
class User:
    name: str = field(metadata={"label": "Full name"})
print(fields(User)[0].metadata["label"])
```

```text
Full name
```

### Example 2: Fields in inheritance order

```python
@dataclass
class Base:
    a: int
@dataclass
class Child(Base):
    b: int
print([f.name for f in fields(Child)], Child(1, 2))
```

```text
['a', 'b'] Child(a=1, b=2)
```

### Example 3: Instance fields as a dict

```python
from dataclasses import asdict
print(asdict(Item("pen", 2.5)))
```

```text
{'name': 'pen', 'price': 2.5, 'qty': 1}
```

### Example 4: Practice

Create a `Task` dataclass with `title`, `done` default False and a class-level `ClassVar` counting tasks.

---

## 8. Common mistakes

### Mistake 1: Non-default after default.

`TypeError: non-default argument 'b' follows default argument`. Reorder, or use `kw_only`.

### Mistake 2: Forgetting the annotation.

`x = 5` creates a class attribute only. `x: int = 5` creates a field.

### Mistake 3: Using a mutable default value.

Lists, dicts and sets raise `ValueError` unless wrapped in `default_factory`.

### Mistake 4: Treating `ClassVar` as an instance field.

It is shared by all instances and not part of `__init__`.

---

## 9. Edge cases

### 1. Annotations can be strings.

`from __future__ import annotations` makes all annotations strings; dataclasses still work.

### 2. Overriding a field in a subclass.

Redeclaring the name keeps its original position in the order.

### 3. `fields()` excludes `ClassVar` and `InitVar` pseudo-fields.

Those are not instance fields.

### 4. `typing.Any` and no type.

Use `Any` when the type is unknown; the annotation is required, not enforced.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | Decorator |
| field() | Per-field options |
| Dataclass Defaults | Defaults |
| InitVar | Init-only |
| Type Hinting | Annotations |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can declare fields with and without defaults.
- [ ] I can read field info with `fields()`.
