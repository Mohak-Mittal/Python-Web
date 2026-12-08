---
title: "Method Overloading Concepts"
type: python-concept
level: 5
topic: 21
tags: [method-overloading-concepts]
---

## 1. What is it?

**Method overloading means having several methods with the same name but different parameters, chosen by the call. Python does *not* support this directly: the last definition wins.**

```python
class Calc:
    def add(self, a, b):
        return a + b
    def add(self, a, b, c):        # replaces the first add
        return a + b + c

c = Calc()
print(c.add(1, 2, 3))
```

```text
6
```

```python
c.add(1, 2)
```

```text
TypeError: Calc.add() missing 1 required positional argument: 'c'
```

---

## 2. Why does it exist?

Languages like Java choose a method by its parameter types. Python is dynamically typed, so the same effect is reached with flexible parameters and other tools.

---

## 3. When should I use it?

Use these alternatives whenever one operation should accept different kinds or numbers of arguments.

---

## 4. How does it work?

### Alternatives

| Need | Tool |
|---|---|
| Different number of arguments | default values, `*args` |
| Different types | `isinstance` checks or `functools.singledispatch` |
| Different ways to build an object | `@classmethod` constructors |
| Only for type checkers | `typing.overload` |

### Defaults and `*args`

```python
class Calc:
    def add(self, *nums):
        return sum(nums)

print(Calc().add(1, 2), Calc().add(1, 2, 3, 4))
```

```text
3 10
```

### `singledispatchmethod` (Python 3.8+)

```python
from functools import singledispatchmethod

class Show:
    @singledispatchmethod
    def render(self, x):
        return f"other: {x}"
    @render.register
    def _(self, x: int):
        return f"int: {x}"
    @render.register
    def _(self, x: str):
        return f"str: {x}"

s = Show()
print(s.render(5), s.render("a"), s.render(2.5))
```

```text
int: 5 str: a other: 2.5
```

Dispatch is based on the type of the first argument after `self`.

---

## 5. Syntax and rules

```python
from functools import singledispatch, singledispatchmethod
from typing import overload

@overload
def f(x: int) -> int: ...
@overload
def f(x: str) -> str: ...
def f(x): ...                 # the only real implementation
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Optional parameter

```python
class Greeter:
    def hello(self, name=None):
        return f"Hello, {name}" if name else "Hello"

print(Greeter().hello(), Greeter().hello("Asha"))
```

```text
Hello Hello, Asha
```

### Example 2: singledispatch on functions

```python
from functools import singledispatch

@singledispatch
def size(x): return 1
@size.register
def _(x: list): return len(x)
@size.register
def _(x: str): return len(x)

print(size(5), size([1, 2, 3]), size("ab"))
```

```text
1 3 2
```

### Example 3: Alternative constructors

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    @classmethod
    def from_tuple(cls, t): return cls(*t)

print(Point.from_tuple((3, 4)).y)
```

```text
4
```

### Example 4: Practice

Write `area(shape, *dims)` that works for a circle (1 value) and a rectangle (2 values) with one function.

---

## 8. Common mistakes

### Mistake 1: Expecting two `def add` methods to coexist.

The second `def` rebinds the name, so the first is lost. The error shows up only when you call it with the old argument count.

### Mistake 2: Using long `if isinstance` chains.

A long chain is hard to extend. `singledispatch` lets you register new types without editing the original function.

### Mistake 3: Treating `typing.overload` as real overloading.

It only describes signatures for tools like mypy. At runtime only the final implementation exists.

### Mistake 4: Dispatching on the wrong argument.

`singledispatch` looks at the **first** argument only (after `self` for the method version).

---

## 9. Edge cases

### 1. Subclass types dispatch correctly.

`singledispatch` picks the closest registered base class, so a `bool` falls back to `int` if `bool` has no handler.

### 2. `None` needs special handling.

Register `type(None)` if you want a separate branch for `None`.

### 3. Default arguments are evaluated once.

Avoid mutable defaults like `[]` in alternative signatures.

### 4. Keyword arguments widen the choices.

`f(a, b=1, *, c=2)` can emulate many overloads with clearer names than positional-only variants.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Method Overriding | Different from overloading |
| Class Methods | Named constructors |
| functools | singledispatch |
| Type Hinting | `typing.overload` |
| Polymorphism | Same name, different behaviour |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain why Python has no method overloading.
- [ ] I can use `singledispatch` or defaults as a replacement.
