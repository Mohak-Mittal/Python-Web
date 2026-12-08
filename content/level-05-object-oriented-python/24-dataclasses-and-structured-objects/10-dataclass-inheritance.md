---
title: "Dataclass Inheritance"
type: python-concept
level: 5
topic: 24
tags: [dataclass-inheritance]
---

## 1. What is it?

**A dataclass can inherit from another dataclass. Fields from the base come first, then the new fields of the child.**

```python
from dataclasses import dataclass, fields

@dataclass
class Animal:
    name: str

@dataclass
class Dog(Animal):
    breed: str

print([f.name for f in fields(Dog)])
print(Dog("Rex", "Lab"))
```

```text
['name', 'breed']
Dog(name='Rex', breed='Lab')
```

---

## 2. Why does it exist?

It reuses field definitions and methods across related data classes without copy and paste.

---

## 3. When should I use it?

Use it for true is-a relations (a `Manager` is an `Employee`). For unrelated pieces of data prefer composition.

---

## 4. How does it work?

### Field collection

Python collects fields from the base classes (in reverse MRO order), then adds the child's. Redeclaring a field in the child replaces its definition but keeps the original position.

### The default-ordering problem

If a base field has a default, **every later field** needs one too:

```python
@dataclass
class Base:
    a: int = 0
@dataclass
class Child(Base):
    b: int
```

```text
TypeError: non-default argument 'b' follows default argument
```

### Solutions

1. Give the child field a default.
2. Make fields keyword-only (`kw_only=True`, Python 3.10+).

```python
@dataclass
class Base2:
    a: int = 0
@dataclass(kw_only=True)
class Child2(Base2):
    b: int
print(Child2(b=5))
```

```text
Child2(a=0, b=5)
```

### Methods and `super()`

Generated methods are regenerated for the child, with all fields. Your own methods are inherited normally.

### Frozen rules

A frozen dataclass cannot inherit from a non-frozen one and vice versa.

### Non-dataclass parent

A normal base class contributes no fields (only methods).

---

## 5. Syntax and rules

```python
@dataclass
class Child(Parent):
    extra: int = 0
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Overriding a default

```python
@dataclass
class Shape:
    sides: int = 0
@dataclass
class Triangle(Shape):
    sides: int = 3

print(Triangle(), [f.name for f in fields(Triangle)])
```

```text
Triangle(sides=3) ['sides']
```

### Example 2: Calling inherited methods

```python
@dataclass
class Person:
    name: str
    def greet(self): return f"Hi, {self.name}"
@dataclass
class Student(Person):
    school: str = "?"
print(Student("Asha", "MIT").greet())
```

```text
Hi, Asha
```

### Example 3: Equality across classes

```python
print(Person("A") == Student("A"))
```

```text
False
```

### Example 4: Practice

Create `Vehicle(wheels)` and `Car(Vehicle)` with an extra `brand` that has no default, using `kw_only`.

---

## 8. Common mistakes

### Mistake 1: Non-default field after a default field from the base.

`TypeError: non-default argument 'b' follows default argument`. Use defaults or `kw_only=True`.

### Mistake 2: Forgetting `@dataclass` on the child.

The child inherits the base `__init__` and ignores its own annotations.

### Mistake 3: Mixing frozen and non-frozen.

Raises `TypeError` at class creation.

### Mistake 4: Comparing different subclasses.

`__eq__` returns `NotImplemented` for different classes, so objects of different classes are never equal.

---

## 9. Edge cases

### 1. `__post_init__` is inherited but not chained.

Call `super().__post_init__()` yourself.

### 2. Class variable defaults.

A plain class attribute without annotation in a base is not a field and is inherited as an ordinary attribute.

### 3. Multiple inheritance.

Fields are collected along the MRO; the order can surprise you, so print `fields()`.

### 4. `slots=True` and inheritance.

Each slotted class should have its own slots; check for `__dict__` in a base without slots.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | Decorator |
| kw_only=True | Order fix |
| Frozen Dataclasses | Frozen rules |
| Inheritance | General idea |
| __post_init__() | Chaining |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can extend a dataclass safely.
- [ ] I can explain the default-ordering rule.
