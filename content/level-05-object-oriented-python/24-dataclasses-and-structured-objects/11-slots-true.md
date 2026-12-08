---
title: "slots=True"
type: python-concept
level: 5
topic: 24
tags: [slots-true]
---

## 1. What is it?

**`@dataclass(slots=True)` (Python 3.10+) generates `__slots__` for the class, which saves memory, speeds attribute access a little and blocks accidental new attributes.**

```python
from dataclasses import dataclass

@dataclass(slots=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
print(p, hasattr(p, "__dict__"))
```

```text
Point(x=1, y=2) False
```

```python
p.z = 3
```

```text
AttributeError: 'Point' object has no attribute 'z'
```

---

## 2. Why does it exist?

Plain instances carry a `__dict__` each. For thousands or millions of small objects, slots reduce memory noticeably.

---

## 3. When should I use it?

Use it for large numbers of small records, or to catch typos in attribute names. Avoid it when you need dynamic attributes, `cached_property`, or when closures reference the class.

---

## 4. How does it work?

### It builds a new class

The decorator cannot add slots to an existing class, so it creates a **new** class and returns that.

```python
class Original: pass
print(dataclass(slots=True)(Original) is Original)
```

```text
False
```

### Defaults work

Defaults are removed from the class body and stored by `__init__`, so there is no `ValueError` about conflicts.

```python
@dataclass(slots=True)
class Config:
    host: str = "localhost"
    port: int = 80
print(Config(), Config.__slots__)
```

```text
Config(host='localhost', port=80) ('host', 'port')
```

### Combine with frozen

```python
@dataclass(slots=True, frozen=True)
class Coord:
    lat: float
    lon: float
print(Coord(1.0, 2.0))
```

```text
Coord(lat=1.0, lon=2.0)
```

### `weakref_slot` (3.11+)

`@dataclass(slots=True, weakref_slot=True)` adds a `__weakref__` slot.

---

## 5. Syntax and rules

```python
@dataclass(slots=True)
class C:
    a: int
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Memory comparison

```python
import sys
@dataclass
class Plain:
    a: int
    b: int
@dataclass(slots=True)
class Slotted:
    a: int
    b: int
pl, sl = Plain(1, 2), Slotted(1, 2)
print(sys.getsizeof(pl) + sys.getsizeof(pl.__dict__) > sys.getsizeof(sl))
```

```text
True
```

### Example 2: No dynamic attributes

```python
Slotted(1, 2).c = 3
```

```text
AttributeError: 'Slotted' object has no attribute 'c'
```

### Example 3: Zero-argument super() trap

```python
@dataclass(slots=True)
class A:
    x: int
    def f(self): return super().__repr__()
A(1).f()
```

```text
TypeError: super(type, obj): obj must be an instance or subtype of type
```

### Example 4: Practice

Create two dataclasses, one slotted and one plain, and compare the memory of 100 000 instances with `sys.getsizeof` on one object.

---

## 8. Common mistakes

### Mistake 1: Using zero-argument `super()` in methods.

The method's hidden `__class__` points at the old class, so `super()` can raise `TypeError`. Use `super(A, self)`, avoid slots for that class, or upgrade Python.

### Mistake 2: Expecting `cached_property` to work.

It needs `__dict__`. Use a normal property or skip slots.

### Mistake 3: Referring to the original class in closures or registries.

The decorator returns a new class; code that captured the old class object breaks.

### Mistake 4: Inheriting from a non-slotted parent.

The subclass still gets a `__dict__`, so the memory benefit is lost.

---

## 9. Edge cases

### 1. No `__dict__`, so `vars(obj)` fails.

Use `dataclasses.asdict()` or `fields()` instead.

### 2. Pickling works.

Slotted dataclasses support pickling in modern protocols.

### 3. Multiple slotted bases conflict.

Layout conflicts raise `TypeError`.

### 4. Combining with `weakref`.

Weak references need `weakref_slot=True`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __slots__ | Underlying feature |
| @dataclass | Options |
| Frozen Dataclasses | Combines well |
| Memory Management | Why it saves memory |
| super() | The trap |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `slots=True` and know its limits.
- [ ] I can explain why `__dict__` disappears.
