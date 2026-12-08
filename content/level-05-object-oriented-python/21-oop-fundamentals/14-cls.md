---
title: "cls"
type: python-concept
level: 5
topic: 21
tags: [cls]
---

## 1. What is it?

**`cls` is the conventional name for the first parameter of a class method. It refers to the class itself (or the subclass that was used for the call).**

```python
class Shape:
    sides = 0
    @classmethod
    def info(cls):
        return f"{cls.__name__} has {cls.sides} sides"

class Triangle(Shape):
    sides = 3

print(Shape.info())
print(Triangle.info())
```

```text
Shape has 0 sides
Triangle has 3 sides
```

---

## 2. Why does it exist?

`cls` lets a method work with the class without hard-coding its name, so inheritance works. It is the heart of alternative constructors and class-level logic.

---

## 3. When should I use it?

Use `cls` inside `@classmethod` methods, in `__new__` (its first parameter is also `cls`), and in metaclass methods.

---

## 4. How does it work?

### `cls` follows the call

```python
class Base:
    @classmethod
    def create(cls):
        return cls()

class Child(Base):
    pass

print(type(Base.create()).__name__)
print(type(Child.create()).__name__)
```

```text
Base
Child
```

### Reading and changing class data

```python
class Settings:
    debug = False
    @classmethod
    def enable_debug(cls):
        cls.debug = True

Settings.enable_debug()
print(Settings.debug)
```

```text
True
```

### In `__new__`

`__new__(cls, ...)` is a static method that gets the class as `cls`, because no object exists yet.

---

## 5. Syntax and rules

```python
class C:
    @classmethod
    def build(cls, *args):
        return cls(*args)

    def __new__(cls, *args):
        return super().__new__(cls)
```

`cls` is only a convention; a name like `klass` also works but is unusual (since `class` is a reserved word).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Factory returning the right type

```python
class Vehicle:
    wheels = 4
    @classmethod
    def make(cls):
        obj = cls()
        obj.label = f"{cls.__name__}({cls.wheels})"
        return obj

class Bike(Vehicle):
    wheels = 2

print(Vehicle.make().label, Bike.make().label)
```

```text
Vehicle(4) Bike(2)
```

### Example 2: Counting per class

```python
class Tracked:
    count = 0
    def __init__(self):
        type(self).count += 1
    @classmethod
    def total(cls):
        return cls.count

class A(Tracked): count = 0
A(); A()
print(A.total(), Tracked.total())
```

```text
2 0
```

### Example 3: Using cls in __new__

```python
class Shout(str):
    def __new__(cls, text):
        return super().__new__(cls, text.upper())

print(Shout("hello"), type(Shout("x")).__name__)
```

```text
HELLO Shout
```

### Example 4: Practice

Write an `Employee.from_string("name-salary")` class method and test it with a `Manager` subclass.

---

## 8. Common mistakes

### Mistake 1: Using `self` instead of `cls` in a class method.

Python does not rename it for you, but the value is the class, so `self.x` style thinking leads to confusing bugs. Name it `cls` to avoid misreading.

### Mistake 2: Hard-coding the class name.

`return Employee(...)` ignores subclasses. `cls(...)` returns the correct type.

### Mistake 3: Trying to read instance attributes with `cls`.

`cls.name` finds only class-level data. Instance attributes exist only on objects.

### Mistake 4: Calling a class method on a missing class.

`cls` is only available inside a class method. Outside, use the class name.

---

## 9. Edge cases

### 1. `cls` can be a subclass.

Always code as if it might be, because someone will inherit from your class later.

### 2. `cls.attr = value` changes the class that was called.

On `Child.set()` it changes `Child`, not `Parent`, because the assignment goes on the class passed in.

### 3. `cls` in metaclass methods is the metaclass.

In a metaclass `__new__(mcs, ...)` the first name is often `mcs` or `metacls` to make that clear.

### 4. `type(self)` is the instance-method equivalent.

In an instance method, `type(self)` gives the same thing `cls` gives in a class method.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Class Methods | Where `cls` is used |
| self | The object version |
| __new__() | Also receives `cls` |
| Constructors | Factories use `cls` |
| Classes | What `cls` points to |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write class methods that return the right subclass.
- [ ] I can explain `cls` vs `self`.
