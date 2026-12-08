---
title: "Abstraction"
type: python-concept
level: 5
topic: 21
tags: [abstraction]
---

## 1. What is it?

**Abstraction means showing only the important parts of something and hiding the messy details behind a simple interface.**

```python
class CoffeeMachine:
    def make_coffee(self):                 # simple public action
        self._heat_water()
        self._grind_beans()
        return "coffee ready"

    def _heat_water(self):  pass           # hidden detail
    def _grind_beans(self): pass           # hidden detail

print(CoffeeMachine().make_coffee())
```

```text
coffee ready
```

The user presses one button. They do not need to know how the water is heated.

---

## 2. Why does it exist?

Without abstraction every user of your code must understand every detail. With it, you can improve or replace the inside while the outside stays the same, and bigger systems stay understandable.

---

## 3. When should I use it?

Use abstraction when many parts of a program need the same capability (save, send, draw) but the way it is done can differ. Define the *what* in one place and let classes decide the *how*.

---

## 4. How does it work?

### Two ways Python does abstraction

1. **Simple interfaces**: small public methods, details in `_private` helpers.
2. **Abstract base classes** (`abc`): a class that declares methods subclasses *must* implement.

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

print(Square(4).area())
```

```text
16
```

### Abstract classes cannot be created

```python
Shape()
```

```text
TypeError: Can't instantiate abstract class Shape without an implementation for abstract method 'area'
```

### Abstraction vs encapsulation

| Abstraction | Encapsulation |
|---|---|
| Hides *complexity* (design level) | Protects *data* (implementation level) |
| "What can I do?" | "Who may touch the data?" |

---

## 5. Syntax and rules

```python
from abc import ABC, abstractmethod

class Base(ABC):
    @abstractmethod
    def required(self): ...
```

A subclass must override every abstract method before it can be instantiated.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Payment interface

```python
class Payment(ABC):
    @abstractmethod
    def pay(self, amount): ...

class Card(Payment):
    def pay(self, amount): return f"card paid {amount}"

class Upi(Payment):
    def pay(self, amount): return f"upi paid {amount}"

for method in (Card(), Upi()):
    print(method.pay(100))
```

```text
card paid 100
upi paid 100
```

### Example 2: Missing implementation

```python
class Cash(Payment):
    pass
Cash()
```

```text
TypeError: Can't instantiate abstract class Cash without an implementation for abstract method 'pay'
```

### Example 3: Facade hides steps

```python
class Order:
    def place(self):
        self._validate(); self._charge(); self._ship()
        return "order placed"
    def _validate(self): pass
    def _charge(self): pass
    def _ship(self): pass

print(Order().place())
```

```text
order placed
```

### Example 4: Practice

Write an abstract `Exporter` with `export(data)` and two subclasses (CSV text and JSON text).

---

## 8. Common mistakes

### Mistake 1: Confusing abstraction with hiding data.

Abstraction is about a clear interface. Hiding variables with underscores is encapsulation. Mixing them leads to over-engineered classes.

### Mistake 2: Making everything abstract.

An abstract base class for a single implementation adds noise. Introduce it when you really have two or more variants.

### Mistake 3: Forgetting to inherit from `ABC`.

`@abstractmethod` is ignored unless the class uses `ABCMeta` (via `ABC`). Without it you can still create the object and the method is never enforced.

### Mistake 4: Leaving too much detail in the interface.

If callers must call `_validate()`, `_charge()` and `_ship()` in order, the abstraction is leaking. Offer one method that does the right thing.

---

## 9. Edge cases

### 1. Abstract methods can have code.

A subclass can call `super().method()` to reuse the base implementation, even though it must override the method.

### 2. Abstract classes can have normal methods and attributes.

They can provide shared behaviour while demanding only a few methods.

### 3. Abstract checks happen at instantiation.

Defining the subclass succeeds; the `TypeError` appears when you try to create the object.

### 4. Duck typing is an alternative.

Python also accepts any object with the right methods. ABCs and Protocols make that expectation explicit.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Abstract Classes | `ABC` basics |
| Abstract Methods | `@abstractmethod` |
| Interfaces | Contracts |
| Encapsulation | Protecting data |
| Protocols | Structural contracts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define an abstract base class and implement it.
- [ ] I can explain abstraction versus encapsulation.
