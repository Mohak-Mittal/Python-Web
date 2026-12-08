---
title: "Abstract Methods"
type: python-concept
level: 5
topic: 22
tags: [abstract-methods]
---

## 1. What is it?

**An abstract method is a method declared with `@abstractmethod` that has no real implementation in the base class and must be overridden by concrete subclasses.**

```python
from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount): ...

class Cash(Payment):
    def pay(self, amount): return f"paid {amount} in cash"

print(Cash().pay(50))
```

```text
paid 50 in cash
```

---

## 2. Why does it exist?

It makes required behaviour explicit and checkable: Python refuses to create an object of a class that still has abstract methods.

---

## 3. When should I use it?

Use abstract methods for the **steps that differ** between subclasses (how to pay, how to draw). Keep shared steps as normal methods in the base.

---

## 4. How does it work?

### Rules

- The class must use `ABCMeta` (usually by inheriting `ABC`).
- A subclass is concrete only when **all** abstract names are overridden.
- Abstract methods may contain code that subclasses can call via `super()`.

```python
class Base(ABC):
    @abstractmethod
    def greet(self):
        return "Hello from base"

class Impl(Base):
    def greet(self):
        return super().greet() + " and Impl"

print(Impl().greet())
```

```text
Hello from base and Impl
```

### Abstract properties

Put `@property` **above** `@abstractmethod`:

```python
class Named(ABC):
    @property
    @abstractmethod
    def name(self): ...

class Dog(Named):
    @property
    def name(self): return "Rex"

print(Dog().name)
```

```text
Rex
```

### Abstract class methods and static methods

```python
class Factory(ABC):
    @classmethod
    @abstractmethod
    def create(cls): ...

class Widget(Factory):
    @classmethod
    def create(cls): return cls()

print(type(Widget.create()).__name__)
```

```text
Widget
```

`@abstractmethod` must be the **innermost** decorator (closest to `def`).

---

## 5. Syntax and rules

```python
@abstractmethod
def method(self): ...

@property
@abstractmethod
def prop(self): ...

@classmethod
@abstractmethod
def make(cls): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Missing override

```python
class Broken(Payment):
    pass
Broken()
```

```text
TypeError: Can't instantiate abstract class Broken without an implementation for abstract method 'pay'
```

### Example 2: Several abstract methods

```python
class Shape(ABC):
    @abstractmethod
    def area(self): ...
    @abstractmethod
    def perimeter(self): ...

class Sq(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2
    def perimeter(self): return 4 * self.s

print(Sq(2).area(), Sq(2).perimeter())
print(sorted(Shape.__abstractmethods__))
```

```text
4 8
['area', 'perimeter']
```

### Example 3: Partially implemented

```python
class OnlyArea(Shape):
    def area(self): return 0
OnlyArea()
```

```text
TypeError: Can't instantiate abstract class OnlyArea without an implementation for abstract method 'perimeter'
```

### Example 4: Practice

Create an abstract `Logger` with `write(msg)` and `format(msg)`; implement a `ConsoleLogger`.

---

## 8. Common mistakes

### Mistake 1: Putting decorators in the wrong order.

`@abstractmethod` must be the one closest to `def`. Writing it above `@property` fails as soon as the class is defined with `AttributeError: attribute '__isabstractmethod__' of 'property' objects is not writable`.

### Mistake 2: Forgetting `ABC`.

Without it the abstract marking is ignored.

### Mistake 3: Misspelling the method in the subclass.

`def are(self)` leaves `area` abstract and instantiation fails with a clear message listing the missing name.

### Mistake 4: Using `pass` or `NotImplementedError` in a non-abstract base.

These fail only when called. `@abstractmethod` fails earlier, at object creation.

---

## 9. Edge cases

### 1. The body can contain code.

Abstract only means "must be overridden"; `super().method()` can still run the base body.

### 2. `abstractproperty` is deprecated.

Use `@property` stacked with `@abstractmethod`.

### 3. Checks happen in `object.__new__`.

That is why overriding `__new__` without calling the base version can skip the check.

### 4. Adding abstract methods later breaks subclasses.

Existing concrete subclasses become abstract and cannot be created until updated.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Abstract Classes | Where they live |
| abc Module | Tooling |
| Method Overriding | How to implement |
| Interfaces | All-abstract classes |
| Properties | Abstract properties |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can declare abstract methods, properties and class methods.
- [ ] I can read the error for unimplemented abstract methods.
