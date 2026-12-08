---
title: "Single Inheritance"
type: python-concept
level: 5
topic: 21
tags: [single-inheritance]
---

## 1. What is it?

**Single inheritance is when a class has exactly one parent class.**

```python
class Vehicle:
    def __init__(self, brand):
        self.brand = brand
    def info(self):
        return f"Vehicle: {self.brand}"

class Car(Vehicle):
    def doors(self):
        return 4

c = Car("Toyota")
print(c.info(), c.doors())
```

```text
Vehicle: Toyota 4
```

---

## 2. Why does it exist?

It is the simplest and clearest form of reuse: a straight line from general to specific. It avoids the ambiguity that comes with several parents.

---

## 3. When should I use it?

Use it for clear is-a relationships where one parent is enough. It is the first choice before reaching for multiple inheritance or mixins.

---

## 4. How does it work?

### Chain of lookup

`c.info()` is not on `Car`, so Python looks at `Vehicle`, then `object`.

```python
print(Car.__bases__)
print(Car.__mro__)
```

```text
(<class '__main__.Vehicle'>,)
(<class '__main__.Car'>, <class '__main__.Vehicle'>, <class 'object'>)
```

### Adding, overriding and extending

```python
class ElectricCar(Vehicle):
    def __init__(self, brand, battery):
        super().__init__(brand)
        self.battery = battery
    def info(self):
        return super().info() + f" (battery {self.battery}kWh)"

print(ElectricCar("Tesla", 75).info())
```

```text
Vehicle: Tesla (battery 75kWh)
```

---

## 5. Syntax and rules

```python
class Child(Parent):
    pass
```

`Child.__bases__` is a tuple with exactly one class.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic reuse

```python
class Person:
    def __init__(self, name): self.name = name
    def hello(self): return f"Hi, I'm {self.name}"
class Student(Person):
    def study(self): return f"{self.name} studies"

s = Student("Asha")
print(s.hello(), "|", s.study())
```

```text
Hi, I'm Asha | Asha studies
```

### Example 2: Check relationships

```python
print(issubclass(Student, Person), isinstance(s, Person), Student.__bases__)
```

```text
True True (<class '__main__.Person'>,)
```

### Example 3: Parent unchanged

```python
print(hasattr(Person("x"), "study"))
```

```text
False
```

### Example 4: Practice

Create `Shape` -> `Rectangle` and give `Rectangle` its own `area()`.

---

## 8. Common mistakes

### Mistake 1: Forgetting `super().__init__()`.

The parent's attributes will not exist. The error appears later when a method asks for them.

### Mistake 2: Putting child-only code in the parent.

If only `Student` needs `study()`, adding it to `Person` makes all persons have it. Keep specific code in the child.

### Mistake 3: Changing parent behaviour by editing the child's copy.

Overriding hides the parent's method for the child only. The parent and other children remain unchanged, which is usually what you want.

### Mistake 4: Writing deep chains by habit.

A chain of five single-inheritance steps is hard to follow even if each step is simple.

---

## 9. Edge cases

### 1. `object` is always at the top.

Even `class A: pass` is single inheritance from `object`.

### 2. Attributes set in the parent's `__init__` belong to the child object.

There is only one object; the parent's `__init__` just fills it.

### 3. Parent changes affect children.

If you add a method to `Person` later, `Student` objects see it immediately.

### 4. `type(obj)` is the child, not the parent.

Use `isinstance(obj, Parent)` to test for the parent.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Inheritance | General idea |
| Multilevel Inheritance | A chain |
| Hierarchical Inheritance | Many children |
| super() | Parent access |
| Method Overriding | Customising |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create a child class with one parent.
- [ ] I can read `__bases__` and `__mro__`.
