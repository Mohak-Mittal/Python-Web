---
title: "Abstract Classes"
type: python-concept
level: 5
topic: 22
tags: [abstract-classes]
---

## 1. What is it?

**An abstract class is a class that cannot be instantiated directly. It exists to be a base for subclasses and usually declares methods that those subclasses must implement.**

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

print(Square(3).area())
```

```text
9
```

```python
Shape()
```

```text
TypeError: Can't instantiate abstract class Shape without an implementation for abstract method 'area'
```

---

## 2. Why does it exist?

It defines a **contract**: every shape must have `area()`. If a subclass forgets, Python tells you immediately instead of failing later in the middle of a program.

---

## 3. When should I use it?

Use an abstract class when several related classes share code and must all provide certain methods. If you only need the method names (no shared code), consider a `Protocol`.

---

## 4. How does it work?

### How the check works

`ABC` uses the metaclass `ABCMeta`. When you create an object, Python looks at the class's set of unimplemented abstract names (`__abstractmethods__`).

```python
print(Shape.__abstractmethods__)
print(Square.__abstractmethods__)
```

```text
frozenset({'area'})
frozenset()
```

### Abstract classes can contain real code

```python
class Report(ABC):
    def render(self):                     # template method
        return f"== {self.title()} ==\n{self.body()}"
    @abstractmethod
    def title(self): ...
    @abstractmethod
    def body(self): ...

class Sales(Report):
    def title(self): return "Sales"
    def body(self): return "100 units"

print(Sales().render())
```

```text
== Sales ==
100 units
```

### Partial implementation is still abstract

A subclass that leaves **any** abstract method unimplemented stays abstract.

```python
class HalfDone(Report):
    def title(self): return "x"
HalfDone()
```

```text
TypeError: Can't instantiate abstract class HalfDone without an implementation for abstract method 'body'
```

---

## 5. Syntax and rules

```python
from abc import ABC, abstractmethod

class Base(ABC):
    @abstractmethod
    def method(self): ...

# or, without inheriting from ABC:
from abc import ABCMeta
class Base(metaclass=ABCMeta): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Plug-in contract

```python
class Exporter(ABC):
    @abstractmethod
    def export(self, data): ...

class Csv(Exporter):
    def export(self, data): return ",".join(map(str, data))

class Pipe(Exporter):
    def export(self, data): return "|".join(map(str, data))

for e in (Csv(), Pipe()):
    print(e.export([1, 2, 3]))
```

```text
1,2,3
1|2|3
```

### Example 2: Concrete helper in an abstract class

```python
class Animal(ABC):
    def __init__(self, name): self.name = name
    @abstractmethod
    def sound(self): ...
    def speak(self): return f"{self.name}: {self.sound()}"

class Cow(Animal):
    def sound(self): return "moo"
print(Cow("Bessie").speak())
```

```text
Bessie: moo
```

### Example 3: isinstance with an abstract class

```python
print(isinstance(Cow("x"), Animal), issubclass(Cow, Animal))
```

```text
True True
```

### Example 4: Practice

Create an abstract `Vehicle` with `wheels()` and a concrete `describe()` that uses it.

---

## 8. Common mistakes

### Mistake 1: Forgetting to inherit from `ABC`.

Without `ABC` (or `metaclass=ABCMeta`) the decorator does nothing and you can create the object freely.

### Mistake 2: Making every base class abstract.

A base class with no required methods does not need to be abstract. Use it only when you need to enforce a contract.

### Mistake 3: Expecting an error when defining the subclass.

The error appears when you **instantiate**, not when the class is defined.

### Mistake 4: Putting data requirements in abstract methods.

Abstract methods cannot force `__init__` to set attributes. Document or use abstract properties.

---

## 9. Edge cases

### 1. Abstract classes can have `__init__`.

Subclasses call it with `super().__init__()`; it just cannot be used to create the abstract class itself.

### 2. They can be used with `isinstance`.

That is what lets you check for a capability without caring about the exact type.

### 3. Class methods and static methods can be abstract.

Combine `@classmethod` (outermost) with `@abstractmethod`.

### 4. Virtual subclasses.

`Base.register(Other)` makes `Other` count as a subclass without inheriting code.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Abstract Methods | What subclasses must implement |
| abc Module | Tools |
| Interfaces | Pure contracts |
| Abstraction | The idea |
| Protocols | Structural typing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create an abstract class and implement a subclass.
- [ ] I can explain when the error is raised.
