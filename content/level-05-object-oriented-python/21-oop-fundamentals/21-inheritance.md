---
title: "Inheritance"
type: python-concept
level: 5
topic: 21
tags: [inheritance]
---

## 1. What is it?

**Inheritance lets a new class (the child) reuse and extend the attributes and methods of an existing class (the parent).**

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def eat(self):
        return f"{self.name} eats"

class Dog(Animal):             # Dog inherits from Animal
    def bark(self):
        return f"{self.name} barks"

d = Dog("Rex")
print(d.eat())
print(d.bark())
```

```text
Rex eats
Rex barks
```

---

## 2. Why does it exist?

It avoids copying code. Shared behaviour lives in the parent; children add or change only what is different. It also models real "is-a" relationships: a `Dog` **is an** `Animal`.

---

## 3. When should I use it?

Use inheritance when the child truly **is a** special kind of the parent and can be used wherever the parent is expected. If the relation is **has a**, use composition.

---

## 4. How does it work?

### Lookup goes up the chain

`d.eat()` is not found on `Dog`, so Python checks `Animal`, then `object`.

```python
print(Dog.__mro__)
print(issubclass(Dog, Animal), isinstance(d, Animal))
```

```text
(<class '__main__.Dog'>, <class '__main__.Animal'>, <class 'object'>)
True True
```

### Extending a method with `super()`

```python
class Cat(Animal):
    def __init__(self, name, indoor):
        super().__init__(name)
        self.indoor = indoor
    def eat(self):
        return super().eat() + " quietly"

print(Cat("Tom", True).eat())
```

```text
Tom eats quietly
```

### Types of inheritance

Single, multiple, multilevel, hierarchical and hybrid (see the next notes).

---

## 5. Syntax and rules

```python
class Child(Parent):
    ...

class Multi(A, B):    # multiple parents
    ...
```

A child inherits everything public and internal. It can add attributes, override methods and call the parent through `super()`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Overriding a method

```python
class Shape:
    def area(self): return 0
class Rect(Shape):
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h

print(Shape().area(), Rect(2, 3).area())
```

```text
0 6
```

### Example 2: Checking relationships

```python
r = Rect(1, 1)
print(isinstance(r, Shape), type(r) is Shape, issubclass(Rect, object))
```

```text
True False True
```

### Example 3: Parent attributes through child

```python
class Employee:
    def __init__(self, name, salary):
        self.name, self.salary = name, salary
class Manager(Employee):
    def __init__(self, name, salary, team):
        super().__init__(name, salary)
        self.team = team

m = Manager("Asha", 90000, ["A", "B"])
print(vars(m))
```

```text
{'name': 'Asha', 'salary': 90000, 'team': ['A', 'B']}
```

### Example 4: Practice

Create `Vehicle` -> `Car` and `Bike` with a `describe()` method that each class customises.

---

## 8. Common mistakes

### Mistake 1: Using inheritance for code reuse only.

A `Stack` that inherits from `list` exposes `insert` and `sort`, which break stack rules. Use composition (hold a list inside) when the relationship is not truly is-a.

### Mistake 2: Forgetting `super().__init__()`.

The child's `__init__` replaces the parent's. Without calling it, parent attributes are missing.

### Mistake 3: Creating very deep hierarchies.

Five or more levels make it hard to know where a method comes from. Prefer shallow trees and small classes.

### Mistake 4: Changing a parent's method meaning.

If a child's `area()` returns something unexpected, code that expects a `Shape` breaks. Children should honour the parent's contract (Liskov principle).

---

## 9. Edge cases

### 1. Every class inherits from `object`.

Even `class A: pass` has `object` as its parent, which is why every object has `__repr__`, `__eq__` and others.

### 2. Private-looking names still inherit.

`_x` is inherited like any name. `__x` is mangled per class, so a child sees `_Parent__x`, not `__x`.

### 3. `isinstance` follows inheritance, `type(x) is` does not.

`isinstance(d, Animal)` is True for a `Dog`, but `type(d) is Animal` is False.

### 4. Class attributes are inherited and can be shadowed.

A child can define the same name to override the parent's value without changing the parent.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Single Inheritance | One parent |
| Multiple Inheritance | Several parents |
| super() | Call the parent |
| Method Overriding | Replace behaviour |
| Composition | Has-a alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create a child class that extends a parent.
- [ ] I can decide between inheritance and composition.
