---
title: "Classes"
type: python-concept
level: 5
topic: 21
tags: [classes]
---

## 1. What is it?

**A class is a blueprint that describes what data (attributes) and actions (methods) its objects will have.**

```python
class Dog:
    species = "Canis familiaris"      # shared by every Dog

    def __init__(self, name):
        self.name = name              # belongs to one Dog

    def bark(self):
        return f"{self.name} says Woof"

print(Dog)
print(type(Dog))
```

```text
<class '__main__.Dog'>
<class 'type'>
```

The `class` statement does two things: it **runs the body** and it **creates a class object** bound to the name `Dog`. A class is itself an object; its type is `type`.

---

## 2. Why does it exist?

Without classes you would need a dictionary and a pile of functions for every kind of thing in your program. A class lets you define the structure **once** and then create as many objects as you want. Python also uses classes to make *new types*: `int`, `list` and `dict` are classes too.

---

## 3. When should I use it?

Write a class when you need:

- Several objects that share the same structure and behaviour.
- Data that must be kept together with the functions that change it.
- A new *type* that other code can check with `isinstance()`.

For a one-off bundle of values, consider a `dataclass` or a `namedtuple` instead (both appear later in this level).

---

## 4. How does it work?

### What happens when Python reads a class

1. Python creates a **new namespace** (a temporary dictionary).
2. It runs every statement in the class body inside that namespace.
3. It calls `type(name, bases, namespace)` to build the class object.
4. It binds the result to the class name.

```python
class Demo:
    print("class body is running now")
    x = 10

print("after the class statement, x is", Demo.x)
```

```text
class body is running now
after the class statement, x is 10
```

The first line prints **while the class is being defined**, not when objects are created.

### Creating objects

Calling the class like a function creates an object:

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(3, 4)
print(p.x, p.y)
print(isinstance(p, Point))
```

```text
3 4
True
```

### Class body vs methods

- Names assigned directly in the body (`species = ...`) become **class attributes**.
- Functions defined in the body become **methods**.
- Names set through `self` inside methods become **instance attributes**.

---

## 5. Syntax and rules

```python
class ClassName:                  # CapWords naming
    """Optional docstring."""
    class_attribute = value

    def __init__(self, params):
        self.attribute = params

    def method(self):
        ...
```

- `class Name:` and `class Name():` mean the same thing in Python 3.
- Every class inherits from `object` automatically.
- The docstring becomes `ClassName.__doc__`.
- An empty class needs `pass` (or a docstring).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A first class

```python
class Student:
    school = "Python Academy"

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def average(self):
        return sum(self.marks) / len(self.marks)

s = Student("Maya", [80, 90, 100])
print(s.name, s.average(), s.school)
```

```text
Maya 90.0 Python Academy
```

### Example 2: Classes are objects

```python
Alias = Student            # same class, new name
print(Alias is Student)
print(Alias("Ravi", [70]).name)
print(Student.__name__, Student.__doc__)
```

```text
True
Ravi
Student None
```

### Example 3: Class body runs once

```python
class Config:
    items = [1, 2, 3]
    total = sum(items)         # runs once, at class creation

print(Config.total)
```

```text
6
```

### Example 4: Practice

Create a `Rectangle` class with `width`, `height`, `area()` and `perimeter()`. Create two rectangles and compare their areas.

---

## 8. Common mistakes

### Mistake 1: Forgetting `self` in a method definition.

Writing `def bark():` inside a class fails when you call `dog.bark()` because Python silently passes the object as the first argument. The error reads `bark() takes 0 positional arguments but 1 was given`. Always list `self` first in instance methods.

### Mistake 2: Calling a method on the class instead of an object.

`Student.average()` has no object to work on, so `self` is missing. Create an object first (`s = Student(...)`) and call `s.average()`. The exception is a class method or static method, which are designed to be called on the class.

### Mistake 3: Putting a mutable value in the class body and expecting a copy per object.

A list written directly in the class body is created **once** and shared by every object. `self.items.append(1)` on one object changes it for all. Create per-object lists inside `__init__` with `self.items = []`.

### Mistake 4: Forgetting to indent the body.

Everything that belongs to the class must be indented. If `def` is not indented it becomes a normal function outside the class, and later calls to `obj.method()` raise `AttributeError`.

---

## 9. Edge cases

### 1. The class body is real code.

You can use loops, `if` statements and `print` in a class body. It runs once when the class is defined. Heavy work there slows down every import of your module.

### 2. Methods defined in the body cannot see class attributes by bare name.

Inside a method, writing `species` raises `NameError`. Use `self.species` or `ClassName.species`. The class body namespace is not a scope that methods can read from directly.

### 3. Classes can be created dynamically.

`type('Dog', (), {})` builds a class at runtime without a `class` statement. This is how frameworks and `make_dataclass()` work behind the scenes.

### 4. Classes can be defined inside functions.

A class made inside a function is recreated on every call, so two calls give two different classes. `isinstance` checks against one will fail for objects of the other.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Objects | What you get when you call a class |
| Attributes | Data stored on classes and objects |
| Methods | Functions inside a class |
| type | The class of every class |
| dataclass | A shortcut for data-holding classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain what the class body does and when it runs.
- [ ] I can create objects and call methods on them.
