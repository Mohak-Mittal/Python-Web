---
title: "Type Hierarchy"
type: python-concept
level: 1
topic: 3
tags: [type-hierarchy]
---

## 1. What is it?

**The type hierarchy shows how Python's types are related to each other: which types are built on, or are special versions of, other types.**

Every class in Python ultimately inherits from one top class: **`object`**.

```python
print(int.__mro__)
print(bool.__mro__)
```

Output:

```text
(<class 'int'>, <class 'object'>)
(<class 'bool'>, <class 'int'>, <class 'object'>)
```

`bool` inherits from `int`, and `int` inherits from `object`.

---

## 2. Why does it exist?

The hierarchy explains why:

- `True + 1` works (bool is an int).
- Every value has methods like `__str__` and `__eq__` (they come from `object`).
- `isinstance(x, object)` is always `True`.

---

## 3. When should I use it?

Look at the hierarchy when you:

- Wonder which methods a type has.
- Use `isinstance()` with parent classes.
- Learn inheritance and abstract base classes.

---

## 4. How does it work?

### A simple map of the built-in types

```text
object
├── int
│   └── bool
├── float
├── complex
├── str
├── bytes
├── bytearray
├── list
├── tuple
├── range
├── dict
├── set
├── frozenset
├── NoneType
└── (many more: functions, modules, exceptions, ...)
```

### Abstract categories (from `collections.abc`)

These describe **behaviour**, not inheritance:

| Category | Types that fit |
|---|---|
| `Iterable` | list, tuple, str, dict, set, range, generators |
| `Sequence` | list, tuple, str, range, bytes |
| `Mapping` | dict |
| `Set` | set, frozenset |
| `Callable` | functions, classes, objects with `__call__` |

### The numbers

```python
import numbers

print(isinstance(5, numbers.Number))
print(isinstance(5, numbers.Integral))
print(isinstance(2.5, numbers.Real))
print(isinstance(1j, numbers.Complex))
```

Output:

```text
True
True
True
True
```

### Method Resolution Order (MRO)

`__mro__` shows the order Python searches for attributes:

```python
class A: pass
class B(A): pass

print(B.__mro__)
```

---

## 5. Syntax and rules

Tools to explore the hierarchy:

```python
cls.__mro__            # tuple of classes in search order
cls.__bases__          # direct parents
cls.__subclasses__()   # direct children
issubclass(A, B)       # is A a child of B?
```

---

## 6. Parameters and return values

| Tool | Returns |
|---|---|
| `bool.__bases__` | `(<class 'int'>,)` |
| `issubclass(bool, int)` | `True` |
| `int.__subclasses__()` | List containing `bool` (and others) |

---

## 7. My practical examples

### Example 1: Parents of a type

```python
print(bool.__bases__)
print(int.__bases__)
```

Output:

```text
(<class 'int'>,)
(<class 'object'>,)
```

### Example 2: issubclass

```python
print(issubclass(bool, int))
print(issubclass(int, float))
```

Output:

```text
True
False
```

### Example 3: Behaviour checks

```python
from collections.abc import Sequence, Mapping

print(isinstance([1], Sequence))
print(isinstance({}, Mapping))
print(isinstance({}, Sequence))
```

Output:

```text
True
True
False
```

### Example 4: Practice

Print the MRO of `bool`, `list`, `dict` and `str`, and describe what you notice.

---

## 8. Common mistakes

### Mistake 1: Assuming `int` inherits from `float`

They are separate types, with their own relation to `numbers`.

### Mistake 2: Thinking hierarchy equals abstract categories

`list` does not inherit from `Sequence` in the MRO, yet it counts as one via registration.

### Mistake 3: Ignoring `object`

It is at the top of every hierarchy.

---

## 9. Edge cases

### 1. `type` is also an object

`isinstance(int, object)` is `True`.

### 2. Multiple inheritance

A class can have several parents, so the hierarchy is a graph, not a tree.

### 3. Some types cannot be subclassed

`bool` and `NoneType` cannot be extended.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| object | Base of all classes |
| Inheritance | Child types get parent behaviour |
| MRO | Method resolution order |
| collections.abc | Abstract categories |
| numbers | Numeric tower |
| isinstance / issubclass | Check relations |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can draw the hierarchy of basic types.
- [ ] I can use `__mro__`, `__bases__` and `issubclass`.
- [ ] I understand abstract categories.
