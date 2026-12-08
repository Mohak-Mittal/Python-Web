---
title: "isinstance()"
type: python-function
level: 5
topic: 21
tags: [isinstance]
---

## 1. What is it?

**`isinstance(obj, cls)` returns `True` if `obj` is an instance of `cls` or of any class that inherits from `cls`.**

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()
print(isinstance(d, Dog), isinstance(d, Animal), isinstance(d, str))
```

```text
True True False
```

---

## 2. Why does it exist?

Sometimes you must act differently depending on what you received. `isinstance` is the standard, inheritance-friendly way to check a type, better than comparing `type(x) == ...`.

---

## 3. When should I use it?

Use it to validate arguments, to choose between a few input types, or to catch objects early. For many types, prefer polymorphism or `singledispatch`.

---

## 4. How does it work?

### Inheritance counts

```python
print(isinstance(True, int))          # bool is a subclass of int
print(type(True) is int)
```

```text
True
False
```

### Several classes at once

Pass a tuple, or (Python 3.10+) a union with `|`:

```python
print(isinstance(5, (int, float)), isinstance("a", int | str))
```

```text
True True
```

### Abstract base classes

```python
from collections.abc import Sequence, Mapping
print(isinstance([1], Sequence), isinstance({}, Mapping), isinstance("abc", Sequence))
```

```text
True True True
```

### Customising

A metaclass or ABC can define `__instancecheck__` to change the answer, which is how `collections.abc` works.

---

## 5. Syntax and rules

```python
isinstance(obj, ClassName)
isinstance(obj, (A, B, C))
isinstance(obj, A | B)          # Python 3.10+
```

---

## 6. Parameters and return values

- `obj`: any object.
- `cls`: a class, a tuple of classes, a union (`A | B`), or something with `__instancecheck__`.
- Returns `True` or `False`.

---

## 7. My practical examples

### Example 1: Validate input

```python
def double(x):
    if not isinstance(x, (int, float)):
        raise TypeError("number expected")
    return x * 2

print(double(4))
```

```text
8
```

### Example 2: Wrong type

```python
double("a")
```

```text
TypeError: number expected
```

### Example 3: Unsupported generic

```python
isinstance([1, 2], list[int])
```

```text
TypeError: isinstance() argument 2 cannot be a parameterized generic
```

### Example 4: Practice

Write `describe(x)` that returns "number", "text" or "collection" using `isinstance` with ABCs.

---

## 8. Common mistakes

### Mistake 1: Using `type(x) == Class`.

It rejects subclasses, so a `bool` or a `Dog` fails a check meant for `int` or `Animal`. Use `isinstance`.

### Mistake 2: Forgetting that `bool` is an `int`.

`isinstance(True, int)` is `True`. If you must exclude booleans, check `isinstance(x, bool)` first.

### Mistake 3: Using generics with `isinstance`.

`list[int]` is not a class you can check against. Check `list` and then inspect the elements.

### Mistake 4: Writing long `isinstance` chains.

A function full of type checks is hard to extend. Move behaviour into methods or use `singledispatch`.

---

## 9. Edge cases

### 1. The second argument must be a class (or tuple).

Passing an instance raises `TypeError: isinstance() arg 2 must be a type, a tuple of types, or a union`.

### 2. Classes are instances of `type`.

`isinstance(int, type)` is `True`, and `isinstance(Dog, type)` is `True`.

### 3. `None` is an instance of `NoneType`.

Use `x is None` for normal checks; `isinstance(x, type(None))` is possible but unusual.

### 4. `__class__` can differ from `type()`.

Proxy objects can fake `__class__`, so `isinstance` may say `True` even when `type(x)` is different.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| issubclass() | Same idea for classes |
| Inheritance | Why subclasses count |
| Polymorphism | Better than many checks |
| abc Module | Abstract base classes |
| Type Hinting | Static alternatives |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `isinstance` with tuples, unions and ABCs.
- [ ] I can explain why `bool` passes an `int` check.
