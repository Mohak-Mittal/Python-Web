---
title: "Multiple Inheritance"
type: python-concept
level: 5
topic: 21
tags: [multiple-inheritance]
---

## 1. What is it?

**Multiple inheritance is when a class has two or more parent classes and gets features from all of them.**

```python
class Flyer:
    def fly(self): return "flying"

class Swimmer:
    def swim(self): return "swimming"

class Duck(Flyer, Swimmer):
    pass

d = Duck()
print(d.fly(), d.swim())
```

```text
flying swimming
```

---

## 2. Why does it exist?

Some objects really combine abilities. Multiple inheritance lets a class assemble them without copying code, and it is the base of the **mixin** pattern.

---

## 3. When should I use it?

Use it for small, focused *mixin* classes that add one ability each (logging, JSON conversion). Avoid mixing several large parents that each have their own state.

---

## 4. How does it work?

### Order matters

When two parents define the same name, the one listed **first** wins (left to right in the MRO).

```python
class A:
    def hi(self): return "A"
class B:
    def hi(self): return "B"
class C(A, B): pass
class D(B, A): pass

print(C().hi(), D().hi())
print([k.__name__ for k in C.__mro__])
```

```text
A B
['C', 'A', 'B', 'object']
```

### The diamond problem

```python
class Base:
    def who(self): return "Base"
class Left(Base):
    def who(self): return "Left>" + super().who()
class Right(Base):
    def who(self): return "Right>" + super().who()
class Bottom(Left, Right):
    def who(self): return "Bottom>" + super().who()

print(Bottom().who())
print([k.__name__ for k in Bottom.__mro__])
```

```text
Bottom>Left>Right>Base
['Bottom', 'Left', 'Right', 'Base', 'object']
```

`Base` is visited **once**, after both `Left` and `Right`. That is C3 linearization (see MRO).

### Mixins

A mixin is a small class meant only to be combined with others, usually without its own `__init__`.

---

## 5. Syntax and rules

```python
class Child(Parent1, Parent2, Parent3):
    ...
```

Python checks that a consistent order exists. If not, class creation raises `TypeError`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mixin adds a feature

```python
import json
class JsonMixin:
    def to_json(self):
        return json.dumps(self.__dict__, sort_keys=True)

class User(JsonMixin):
    def __init__(self, name, age): self.name, self.age = name, age

print(User("Asha", 30).to_json())
```

```text
{"age": 30, "name": "Asha"}
```

### Example 2: Conflict resolved by order

```python
class Loud:
    def speak(self): return "LOUD"
class Quiet:
    def speak(self): return "quiet"
class Mixed(Loud, Quiet): pass
print(Mixed().speak())
```

```text
LOUD
```

### Example 3: Inconsistent bases

```python
class X: pass
class Y(X): pass
class Z(X, Y): pass
```

```text
TypeError: Cannot create a consistent method resolution
order (MRO) for bases X, Y
```

### Example 4: Practice

Create `Walker`, `Swimmer` and `Flyer` classes and combine them into `Duck` and `Frog` (without `fly`).

---

## 8. Common mistakes

### Mistake 1: Parents that all define `__init__` without cooperation.

Only the first parent's `__init__` runs unless every class calls `super().__init__()`. The other parents' attributes are then missing.

### Mistake 2: Relying on a specific parent's method by name.

Calling `A.hi(self)` directly skips the MRO, so a diamond may run a method twice or not at all. Use `super()`.

### Mistake 3: Combining big classes with state.

Two large parents with conflicting attributes lead to bugs that are hard to trace. Keep extra parents small.

### Mistake 4: Ignoring parent order.

`class C(A, B)` and `class C(B, A)` behave differently when names clash. Decide the order on purpose.

---

## 9. Edge cases

### 1. MRO conflicts raise `TypeError`.

If the parent order contradicts a parent's own order, Python refuses to create the class.

### 2. `__slots__` and layout.

Two parents with non-empty `__slots__` cannot both be inherited (layout conflict).

### 3. `super()` does not mean "the parent".

It means "next in the MRO", which may be a sibling class.

### 4. Mixins should come first.

Put mixins before the main base so their overrides take effect: `class View(LoginMixin, BaseView)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Method Resolution Order | How Python picks |
| MRO | `__mro__` |
| super() | Cooperative calls |
| Mixins | Small capabilities |
| Hybrid Inheritance | Mixed shapes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can combine two parents and predict which method wins.
- [ ] I can explain the diamond with `super()`.
