---
title: "@dataclass"
type: python-concept
level: 5
topic: 24
tags: [dataclass]
---

## 1. What is it?

**`@dataclass` is the class decorator that reads your annotated fields and adds `__init__`, `__repr__`, `__eq__` (and optionally more).**

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int = 0

s = Student("Asha", 90)
print(s)
print(s == Student("Asha", 90))
```

```text
Student(name='Asha', marks=90)
True
```

---

## 2. Why does it exist?

It removes boilerplate and keeps the field list in one readable place. Its options control which methods are generated.

---

## 3. When should I use it?

Use it for any data-holding class. Tune options for immutability, ordering, speed (`slots`) and keyword-only arguments.

---

## 4. How does it work?

### Options (Python 3.12)

| Option | Default | Effect |
|---|---|---|
| `init` | True | generate `__init__` |
| `repr` | True | generate `__repr__` |
| `eq` | True | generate `__eq__` |
| `order` | False | add `<`, `<=`, `>`, `>=` (compare as tuples of fields) |
| `unsafe_hash` | False | force a `__hash__` |
| `frozen` | False | make instances read-only |
| `match_args` | True | `__match_args__` for pattern matching (3.10+) |
| `kw_only` | False | all fields keyword-only (3.10+) |
| `slots` | False | use `__slots__` (3.10+) |
| `weakref_slot` | False | add `__weakref__` slot (3.11+) |

### Hash rules

| `eq` | `frozen` | `__hash__` |
|---|---|---|
| True | False | set to `None` (unhashable) |
| True | True | generated from fields |
| False | any | inherited from `object` |

```python
@dataclass
class A: x: int
@dataclass(frozen=True)
class B: x: int
for cls in (A, B):
    try:
        hash(cls(1)); print(cls.__name__, "hashable")
    except TypeError:
        print(cls.__name__, "unhashable")
```

```text
A unhashable
B hashable
```

### Ordering

```python
@dataclass(order=True)
class Version:
    major: int
    minor: int
print(Version(1, 2) < Version(1, 10), sorted([Version(2, 0), Version(1, 5)]))
```

```text
True [Version(major=1, minor=5), Version(major=2, minor=0)]
```

### Pattern matching

```python
@dataclass
class Pt:
    x: int
    y: int
match Pt(1, 2):
    case Pt(x, y):
        print("matched", x, y)
```

```text
matched 1 2
```

---

## 5. Syntax and rules

```python
@dataclass
class C: ...

@dataclass(frozen=True, order=True, slots=True, kw_only=True)
class D: ...
```

---

## 6. Parameters and return values

- Keyword options as in the table.
- The decorated class is **modified and returned** (except with `slots=True`, which returns a new class).

---

## 7. My practical examples

### Example 1: Frozen and hashable

```python
@dataclass(frozen=True)
class Key:
    a: int
    b: str

d = {Key(1, "x"): "value"}
print(d[Key(1, "x")])
```

```text
value
```

### Example 2: Ordering across different classes

```python
@dataclass(order=True)
class P1: x: int
@dataclass(order=True)
class P2: x: int
P1(1) < P2(2)
```

```text
TypeError: '<' not supported between instances of 'P1' and 'P2'
```

### Example 3: Equality needs the same class

```python
print(Student("A", 1) == ("A", 1))
```

```text
False
```

### Example 4: Practice

Create an `Order(id, items, paid=False)` dataclass and sort several orders with `order=True`.

---

## 8. Common mistakes

### Mistake 1: Using `order=True` with `eq=False`.

It raises `ValueError: eq must be true if order is true`.

### Mistake 2: Expecting `eq=True` to keep hashing.

Mutable dataclasses with `eq=True` become unhashable. Use `frozen=True` if you need them in sets.

### Mistake 3: Using `unsafe_hash=True` on mutable data.

Changing a field after inserting into a set breaks lookups. Prefer frozen.

### Mistake 4: Writing your own `__init__` and expecting generated behaviour.

If you define `__init__` in the class body, the decorator keeps yours and does not generate one, so field defaults no longer shape construction. Use `__post_init__` for extra setup instead.

---

## 9. Edge cases

### 1. Existing methods are kept.

`__init__`, `__repr__` and `__eq__` that you write in the class body are not overwritten. Ordering methods are stricter: defining `__lt__` together with `order=True` raises `TypeError`.

### 2. Comparisons are field tuples.

`order=True` compares `(f1, f2, ...)` in field order.

### 3. `slots=True` creates a new class.

Closures referring to the old class and zero-argument `super()` may fail in 3.12.

### 4. Class-level `ClassVar`.

Annotating with `ClassVar[...]` keeps the attribute off the field list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| dataclasses Module | Overview |
| Frozen Dataclasses | Immutability |
| slots=True | Memory |
| kw_only=True | Keyword-only |
| Dataclass Fields | Fields |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose options for frozen, ordered and slotted dataclasses.
- [ ] I can explain the hash table of rules.
