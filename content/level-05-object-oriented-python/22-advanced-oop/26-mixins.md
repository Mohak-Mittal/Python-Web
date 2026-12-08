---
title: "Mixins"
type: python-concept
level: 5
topic: 22
tags: [mixins]
---

## 1. What is it?

**A mixin is a small class that provides one extra ability and is meant to be combined with other classes through multiple inheritance. It is not meant to be used alone.**

```python
import json

class JsonMixin:
    def to_json(self):
        return json.dumps(vars(self), sort_keys=True)

class Product(JsonMixin):
    def __init__(self, name, price):
        self.name, self.price = name, price

print(Product("Pen", 10).to_json())
```

```text
{"name": "Pen", "price": 10}
```

---

## 2. Why does it exist?

It lets you share a single feature (logging, JSON, comparison) among many unrelated classes without a deep hierarchy.

---

## 3. When should I use it?

Use a mixin for a focused, reusable ability that does not need its own state or whose state is minimal. If you need a lot of shared state, use composition.

---

## 4. How does it work?

### Typical rules

1. A mixin has a clear single purpose.
2. It does not define `__init__` (or accepts `**kwargs` and calls `super()`).
3. It relies on methods or attributes that the host class provides.
4. It is listed **before** the main base: `class View(LoginMixin, BaseView)`.

### Cooperative mixin with `super()`

```python
class LogMixin:
    def save(self):
        print("saving...")
        return super().save()

class Model:
    def save(self): return "saved"

class User(LogMixin, Model): pass
print(User().save())
```

```text
saving...
saved
```

### Ordering effects

```python
class Upper:
    def render(self): return super().render().upper()
class Exclaim:
    def render(self): return super().render() + "!"
class Base:
    def render(self): return "hello"

class A(Upper, Exclaim, Base): pass
class B(Exclaim, Upper, Base): pass
print(A().render(), B().render())
```

```text
HELLO! HELLO!
```

---

## 5. Syntax and rules

```python
class SomethingMixin:
    def feature(self): ...

class Host(SomethingMixin, MainBase):
    pass
```

Naming: end the class name with `Mixin`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Comparison mixin

```python
class OrderMixin:
    def __lt__(self, other): return self.key() < other.key()
    def __gt__(self, other): return self.key() > other.key()

class Version(OrderMixin):
    def __init__(self, n): self.n = n
    def key(self): return self.n

print(Version(1) < Version(2), max([Version(3), Version(9)]).n)
```

```text
True 9
```

### Example 2: Reusing across unrelated classes

```python
class ReprMixin:
    def __repr__(self):
        items = ", ".join(f"{k}={v!r}" for k, v in vars(self).items())
        return f"{type(self).__name__}({items})"

class Point(ReprMixin):
    def __init__(self, x, y): self.x, self.y = x, y
class Tag(ReprMixin):
    def __init__(self, t): self.t = t

print(Point(1, 2), Tag("a"))
```

```text
Point(x=1, y=2) Tag(t='a')
```

### Example 3: Mixin missing host method

```python
class Lonely(OrderMixin): pass
Lonely() < Lonely()
```

```text
AttributeError: 'Lonely' object has no attribute 'key'
```

### Example 4: Practice

Create `TimestampMixin` that stores a `created` time on first use, and apply it to two different classes.

---

## 8. Common mistakes

### Mistake 1: Putting the mixin after the main base.

Then the base's version of a method wins and the mixin's override never runs. List mixins first.

### Mistake 2: Mixins with their own state and `__init__`.

They break cooperative initialisation. Keep them stateless or pass `**kwargs` through `super().__init__`.

### Mistake 3: Assuming the host provides names that it doesn't.

`OrderMixin` needs `key()`. Document the requirement; missing names show up only at call time.

### Mistake 4: Building a mixin tower.

Stacking six mixins makes the MRO hard to follow. Prefer composition for complex combinations.

---

## 9. Edge cases

### 1. Mixins should end in `super()` calls.

A method that does not call `super()` stops the chain for later mixins.

### 2. Name clashes.

Two mixins with the same method name conflict; the first in the MRO wins.

### 3. Mixins and `__slots__`.

Mixins should define `__slots__ = ()` if the host uses slots, so no `__dict__` is created.

### 4. Django-style mixins.

Frameworks use mixins heavily (for example login or permission checks in class-based views).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple Inheritance | Mechanism |
| Method Resolution Order | Order effects |
| super() | Cooperative calls |
| Composition over Inheritance | Alternative |
| Interfaces | Contracts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a small mixin and combine it with a class.
- [ ] I can predict the effect of mixin order.
