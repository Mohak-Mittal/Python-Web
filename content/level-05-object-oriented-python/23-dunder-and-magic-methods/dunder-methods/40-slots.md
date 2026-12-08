---
title: "__slots__"
type: python-concept
level: 5
topic: 23
tags: [slots]
---

## 1. What is it?

**`__slots__` is a class attribute that lists the only attribute names instances may have. It removes the per-object `__dict__`, saving memory and blocking typos.**

```python
class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
print(p.x, p.y, hasattr(p, "__dict__"))
```

```text
1 2 False
```

```python
p.z = 3
```

```text
AttributeError: 'Point' object has no attribute 'z'
```

---

## 2. Why does it exist?

Millions of small objects with `__dict__` waste memory. Slots store attributes in a fixed layout, and they stop accidental new attributes.

---

## 3. When should I use it?

Use it for many small instances (points, nodes, records) or to lock the allowed names. Skip it when you need dynamic attributes or weak references without extra setup.

---

## 4. How does it work?

### What changes

- No `__dict__` (unless you add `"__dict__"` to the slots).
- Each slot is a **member descriptor** on the class.
- Slightly faster attribute access and notably less memory per object.

```python
import sys
class Regular:
    def __init__(self): self.a, self.b = 1, 2
class Slotted:
    __slots__ = ("a", "b")
    def __init__(self): self.a, self.b = 1, 2

r, s = Regular(), Slotted()
print(sys.getsizeof(r) + sys.getsizeof(r.__dict__) > sys.getsizeof(s))
```

```text
True
```

### Inheritance

A subclass without `__slots__` gets a `__dict__` again:

```python
class Sub(Slotted): pass
print(hasattr(Sub(), "__dict__"))
class Sub2(Slotted):
    __slots__ = ("c",)
print(hasattr(Sub2(), "__dict__"))
```

```text
True
False
```

### Extras

```python
class W:
    __slots__ = ("x", "__weakref__")
import weakref
print(weakref.ref(W()) is not None)
```

```text
True
```

Without `__weakref__` in the slots you cannot create weak references.

---

## 5. Syntax and rules

```python
class C:
    __slots__ = ("a", "b")        # allowed names
    __slots__ = ()                # no attributes at all (for mixins)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unset slot

```python
class Q:
    __slots__ = ("v",)
Q().v
```

```text
AttributeError: 'Q' object has no attribute 'v'
```

### Example 2: Defaults conflict

```python
class Bad:
    __slots__ = ("x",)
    x = 5
```

```text
ValueError: 'x' in __slots__ conflicts with class variable
```

### Example 3: Dataclass with slots (3.10+)

```python
from dataclasses import dataclass
@dataclass(slots=True)
class P:
    x: int
    y: int
print(P(1, 2), hasattr(P(1, 2), "__dict__"))
```

```text
P(x=1, y=2) False
```

### Example 4: Practice

Create `Particle` with slots for position and velocity and check that adding a new attribute fails.

---

## 8. Common mistakes

### Mistake 1: Expecting class-level defaults for slots.

A class attribute with the same name as a slot raises `ValueError: 'x' in __slots__ conflicts with class variable`. Set defaults in `__init__`.

### Mistake 2: Subclass forgets `__slots__`.

The subclass has a `__dict__` again and the memory benefit disappears.

### Mistake 3: Forgetting `__weakref__` or `__dict__`.

Weak references and dynamic attributes need those names in `__slots__`.

### Mistake 4: Multiple inheritance with several slotted parents.

Two bases with non-empty slots cause `TypeError: multiple bases have instance lay-out conflict`.

---

## 9. Edge cases

### 1. Unset slots raise `AttributeError`.

An unassigned slot has no default value.

### 2. Pickling.

Slotted classes pickle fine in protocol 2+; older protocols need `__getstate__`.

### 3. `vars(obj)` fails.

Without `__dict__` it raises `TypeError`. Use `getattr` over `__slots__` names.

### 4. `@cached_property` fails.

It needs a `__dict__` to store the cached value.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __dict__ | What slots remove |
| Dynamic Attributes | Blocked by slots |
| Dataclasses | `slots=True` |
| Memory Management | Memory savings |
| Inheritance | Slots in subclasses |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and inherit slotted classes correctly.
- [ ] I can explain the memory trade-off.
