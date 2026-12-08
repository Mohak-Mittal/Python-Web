---
title: "Class Methods"
type: python-concept
level: 5
topic: 21
tags: [class-methods]
---

## 1. What is it?

**A class method is a method decorated with `@classmethod` whose first parameter, `cls`, receives the class instead of an object.**

```python
class Pizza:
    def __init__(self, toppings):
        self.toppings = toppings

    @classmethod
    def margherita(cls):
        return cls(["tomato", "mozzarella"])

p = Pizza.margherita()
print(p.toppings)
```

```text
['tomato', 'mozzarella']
```

---

## 2. Why does it exist?

Sometimes an action belongs to the class as a whole, most often **creating objects in alternative ways**. Python allows only one `__init__`, so class methods act as named constructors.

---

## 3. When should I use it?

Use a class method for alternative constructors (`from_string`, `from_dict`), for factories that must work correctly in subclasses, and for operations on class-level data.

---

## 4. How does it work?

### `cls` is the class that was actually used

```python
class Animal:
    sound = "..."
    @classmethod
    def make(cls):
        return cls()
    @classmethod
    def describe(cls):
        return f"{cls.__name__} says {cls.sound}"

class Dog(Animal):
    sound = "Woof"

print(Dog.describe())
print(type(Dog.make()).__name__)
```

```text
Dog says Woof
Dog
```

`Dog.make()` builds a `Dog`, not an `Animal`. That is the key advantage over writing `Animal()` inside the method.

### Alternative constructor

```python
class Date:
    def __init__(self, y, m, d):
        self.y, self.m, self.d = y, m, d

    @classmethod
    def from_string(cls, s):
        y, m, d = map(int, s.split("-"))
        return cls(y, m, d)

d = Date.from_string("2025-03-09")
print(d.y, d.m, d.d)
```

```text
2025 3 9
```

### Callable on objects too

`d.from_string("2024-01-01")` works as well; `cls` is still the class (`type(d)`).

---

## 5. Syntax and rules

```python
class C:
    @classmethod
    def name(cls, *args):
        return cls(*args)
```

The decorator must be directly above `def`. Naming the first parameter `cls` is a strong convention.

---

## 6. Parameters and return values

- `cls`: the class (the one used for the call, which may be a subclass).
- Other parameters: normal.
- Return: often a new instance (`cls(...)`).

---

## 7. My practical examples

### Example 1: Parsing alternative input

```python
class Person:
    def __init__(self, name, age):
        self.name, self.age = name, age

    @classmethod
    def from_csv(cls, line):
        name, age = line.split(",")
        return cls(name.strip(), int(age))

p = Person.from_csv("Maya, 31")
print(p.name, p.age)
```

```text
Maya 31
```

### Example 2: Subclass-friendly factory

```python
class Student(Person):
    pass

s = Student.from_csv("Ravi, 20")
print(type(s).__name__)
```

```text
Student
```

### Example 3: Class-level counter

```python
class Registry:
    items = []
    @classmethod
    def register(cls, x):
        cls.items.append(x)
        return len(cls.items)

Registry.register("a")
print(Registry.register("b"))
```

```text
2
```

### Example 4: Practice

Add a `from_dict` class method to `Person` and test it with a subclass.

---

## 8. Common mistakes

### Mistake 1: Hard-coding the class name inside the method.

`return Person(...)` always builds a `Person`, even when called on `Student`. Use `cls(...)` so subclasses work.

### Mistake 2: Using `self` in a class method.

There is no object, so `self.name` fails with `NameError`. Class methods can only use class-level data through `cls`.

### Mistake 3: Forgetting `@classmethod`.

Without the decorator the first parameter is bound to an object, so `Person.from_csv('x')` gives `missing 1 required positional argument`.

### Mistake 4: Using a class method when a static method is enough.

If the method never uses `cls`, a `@staticmethod` or a plain function is simpler. Reach for `cls` only when you need it.

---

## 9. Edge cases

### 1. `cls` may be a subclass.

That is the whole point, but it means `cls.attr` may find a subclass override.

### 2. Class methods can be chained with other decorators.

Stacking `@classmethod` on `@property` worked from Python 3.9 (it still runs in 3.12), but the Python docs deprecate it from 3.11 and it is not supported in 3.13. Avoid it.

### 3. They are inherited like normal methods.

A subclass can override a class method and still call `super().method()`.

### 4. Class methods work before any object exists.

That is why `dict.fromkeys()` and `datetime.now()` are class methods.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Instance Methods | Receive `self` |
| Static Methods | Receive nothing |
| cls | The first parameter |
| Constructors | Named constructors |
| Class Attributes | What `cls` can reach |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write an alternative constructor with `@classmethod`.
- [ ] I can explain why `cls` helps subclasses.
