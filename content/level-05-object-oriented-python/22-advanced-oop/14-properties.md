---
title: "Properties"
type: python-concept
level: 5
topic: 22
tags: [properties]
---

## 1. What is it?

**A property is an attribute that runs code when you read, write or delete it, while still looking like a plain attribute (`obj.value`).**

```python
class Circle:
    def __init__(self, r):
        self.r = r

    @property
    def area(self):
        return round(3.14159 * self.r ** 2, 2)

c = Circle(2)
print(c.area)
c.r = 3
print(c.area)
```

```text
12.57
28.27
```

---

## 2. Why does it exist?

Properties let you start with a simple attribute and later add validation or calculation without changing how callers use the class. That is why Python code rarely needs `get_x()` and `set_x()`.

---

## 3. When should I use it?

Use a property for computed values, validated assignments, read-only attributes, and for keeping two values consistent.

---

## 4. How does it work?

### What a property is underneath

A `property` is a **data descriptor** object stored on the class. It has up to three functions: getter, setter and deleter.

```python
class T:
    def get_x(self): return 5
    x = property(get_x)

print(T().x, type(T.__dict__["x"]).__name__)
```

```text
5 property
```

### Three roles

| Role | Decorator |
|---|---|
| Read | `@property` |
| Write | `@name.setter` |
| Delete | `@name.deleter` |

### Read-only and computed

```python
class Rectangle:
    def __init__(self, w, h): self.w, self.h = w, h
    @property
    def area(self): return self.w * self.h
    @property
    def is_square(self): return self.w == self.h

r = Rectangle(3, 3)
print(r.area, r.is_square)
```

```text
9 True
```

### Properties beat the instance dict

Because they are data descriptors, the property is found before anything in `obj.__dict__`.

---

## 5. Syntax and rules

```python
class C:
    @property
    def x(self): ...
    @x.setter
    def x(self, value): ...
    @x.deleter
    def x(self): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Validated attribute

```python
class Person:
    def __init__(self, age): self.age = age
    @property
    def age(self): return self._age
    @age.setter
    def age(self, v):
        if v < 0: raise ValueError("age must be >= 0")
        self._age = v

p = Person(10)
p.age = 11
print(p.age)
```

```text
11
```

### Example 2: Read-only

```python
Rectangle(2, 3).area = 10
```

```text
AttributeError: property 'area' of 'Rectangle' object has no setter
```

### Example 3: Cached expensive value

```python
from functools import cached_property
class Report:
    @cached_property
    def data(self):
        print("computing once")
        return [1, 2, 3]

r = Report()
print(r.data, r.data)
```

```text
computing once
[1, 2, 3] [1, 2, 3]
```

### Example 4: Practice

Create a `Temperature` class with `celsius` stored and `fahrenheit` as a property with a setter.

---

## 8. Common mistakes

### Mistake 1: Using the same name for the stored value and the property.

`self.age = v` inside the `age` setter calls the setter again forever (`RecursionError`). Store in `self._age`.

### Mistake 2: Doing heavy work in a getter.

Callers expect `obj.x` to be cheap. If it is expensive use `functools.cached_property` or a method.

### Mistake 3: Forgetting that no setter means read-only.

Assigning to a property without a setter raises `AttributeError: property 'x' of 'C' object has no setter`.

### Mistake 4: Adding properties for plain data.

If there are no rules, a normal attribute is simpler. Add the property later; callers will not notice.

---

## 9. Edge cases

### 1. Properties live on the class.

`Class.x` returns the property object itself, not a value.

### 2. Inheritance replaces whole properties.

Overriding only the getter in a child can drop the parent's setter; use `@Parent.x.getter` to modify one part.

### 3. `cached_property` needs a `__dict__`.

It does not work with `__slots__` classes that lack `__dict__`.

### 4. Exceptions inside a getter.

An `AttributeError` raised inside a getter can be mistaken for a missing attribute and trigger `__getattr__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @property | The decorator |
| Property Setters | Writing |
| Property Deleters | Deleting |
| Encapsulation | Why properties exist |
| Descriptors | How they work |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a property with getter, setter and deleter.
- [ ] I can explain why properties are data descriptors.
