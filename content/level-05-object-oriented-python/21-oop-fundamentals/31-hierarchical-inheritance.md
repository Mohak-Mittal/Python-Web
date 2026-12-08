---
title: "Hierarchical Inheritance"
type: python-concept
level: 5
topic: 21
tags: [hierarchical-inheritance]
---

## 1. What is it?

**Hierarchical inheritance is when several child classes inherit from the same single parent.**

```python
class Shape:
    def describe(self): return f"A {type(self).__name__}"

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return round(3.14159 * self.r ** 2, 2)

class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

for s in (Circle(1), Square(2)):
    print(s.describe(), s.area())
```

```text
A Circle 3.14
A Square 4
```

---

## 2. Why does it exist?

Shared behaviour lives once in the parent, while each child customises its own part. It is the most common real-world shape of inheritance.

---

## 3. When should I use it?

Use it when you have a family of related types with a common interface (shapes, employees, payment methods).

---

## 4. How does it work?

### Parent defines the contract

```python
from abc import ABC, abstractmethod
class Employee(ABC):
    def __init__(self, name): self.name = name
    @abstractmethod
    def pay(self): ...

class Salaried(Employee):
    def pay(self): return 3000
class Hourly(Employee):
    def __init__(self, name, hours): super().__init__(name); self.hours = hours
    def pay(self): return 20 * self.hours

for e in (Salaried("A"), Hourly("B", 100)):
    print(e.name, e.pay())
```

```text
A 3000
B 2000
```

### Siblings are independent

`Circle` and `Square` do not know each other. Changing one does not affect the other.

---

## 5. Syntax and rules

```python
class Parent: ...
class ChildA(Parent): ...
class ChildB(Parent): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sibling check

```python
print(issubclass(Circle, Shape), issubclass(Circle, Square))
```

```text
True False
```

### Example 2: Shared method on parent

```python
print(Circle(1).describe(), "|", Square(1).describe())
```

```text
A Circle | A Square
```

### Example 3: Add a sibling without touching others

```python
class Triangle(Shape):
    def __init__(self, b, h): self.b, self.h = b, h
    def area(self): return 0.5 * self.b * self.h

print(Triangle(4, 3).area())
```

```text
6.0
```

### Example 4: Practice

Create `Account` -> `Savings` and `Current` with different `monthly_fee()` rules.

---

## 8. Common mistakes

### Mistake 1: Putting child-specific code in the parent.

If only `Circle` needs `radius`, keep it in `Circle`. A bloated parent forces all siblings to carry it.

### Mistake 2: Using `isinstance` chains to treat siblings differently.

If code checks `if isinstance(x, Circle)` all over, move that behaviour into a method on the classes.

### Mistake 3: Forgetting the parent's `__init__`.

Each sibling must call `super().__init__()` if the parent sets attributes.

### Mistake 4: Assuming siblings share instances.

`Circle(1)` and `Square(1)` are separate objects; only the **class code** is shared via the parent.

---

## 9. Edge cases

### 1. Siblings cannot use each other's methods.

A `Circle` has no `Square` method unless the parent defines it.

### 2. A class attribute on the parent is shared by all siblings.

Changing `Shape.count` through one child changes it for every sibling (unless a child shadows it).

### 3. Adding a method to the parent appears in all children.

That is useful for shared features, risky for accidental clashes.

### 4. Abstract parents force all siblings to implement the contract.

Missing an abstract method fails at instantiation.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Single Inheritance | One parent, one child |
| Polymorphism | Same call, different result |
| Abstract Classes | Contract in the parent |
| Method Overriding | Customise per child |
| Inheritance | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build one parent with several children.
- [ ] I can use polymorphism across siblings.
