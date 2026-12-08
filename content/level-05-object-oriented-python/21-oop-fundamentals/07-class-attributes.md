---
title: "Class Attributes"
type: python-concept
level: 5
topic: 21
tags: [class-attributes]
---

## 1. What is it?

**A class attribute is a value stored on the class itself and shared by all its objects.**

```python
class Employee:
    company = "Acme"          # class attribute
    count = 0

    def __init__(self, name):
        self.name = name
        Employee.count += 1

a, b = Employee("A"), Employee("B")
print(a.company, b.company, Employee.count)
```

```text
Acme Acme 2
```

---

## 2. Why does it exist?

Some facts are true for the whole class: a tax rate, the number of objects created, a default colour. Storing them once saves memory and keeps them consistent.

---

## 3. When should I use it?

Use class attributes for constants, defaults and counters. Do **not** use them for data that should differ per object.

---

## 4. How does it work?

### Reading goes through the lookup chain

`obj.attr` checks the object first, then the class. If the object has no own `attr`, it finds the class one.

### Writing is where people get caught

```python
class Tax:
    rate = 0.10

a, b = Tax(), Tax()
Tax.rate = 0.15           # changes it for everyone
print(a.rate, b.rate)
a.rate = 0.50             # creates an instance attribute on a only
print(a.rate, b.rate, Tax.rate)
```

```text
0.15 0.15
0.5 0.15 0.15
```

### Mutable class attributes are shared

```python
class Bad:
    tags = []
x, y = Bad(), Bad()
x.tags.append("hot")
print(y.tags)
```

```text
['hot']
```

`x.tags.append` does not assign; it changes the one shared list.

### Counting with `self.__class__`

Use `type(self).count += 1` if subclasses should keep their own counter.

---

## 5. Syntax and rules

```python
class C:
    shared = 0                 # class attribute
    def method(self):
        self.shared            # read (via lookup)
        C.shared += 1          # write on the class
        type(self).shared += 1 # write on the actual class of the object
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Constant and counter

```python
class Circle:
    PI = 3.14159
    made = 0
    def __init__(self, r):
        self.r = r
        Circle.made += 1
    def area(self):
        return self.PI * self.r ** 2

print(Circle(1).area(), Circle(2).area(), Circle.made)
```

```text
3.14159 12.56636 2
```

### Example 2: The `self.count += 1` trap

```python
class Hits:
    count = 0
    def hit(self):
        self.count += 1       # reads class value, writes NEW instance value

h = Hits()
h.hit(); h.hit()
print(h.count, Hits.count, vars(h))
```

```text
2 0 {'count': 2}
```

### Example 3: Subclass counters

```python
class Base:
    n = 0
    def __init__(self):
        type(self).n += 1
class A(Base): n = 0
class B(Base): n = 0
A(); A(); B()
print(A.n, B.n, Base.n)
```

```text
2 1 0
```

### Example 4: Practice

Create a `Product` class with a class attribute `discount` and a method that returns the price after discount. Change `discount` on the class and see all products update.

---

## 8. Common mistakes

### Mistake 1: Using `self.count += 1` to change a shared counter.

That line reads the class value, adds one, and stores the result as a **new instance attribute**. The class counter never changes. Use `Class.count += 1`.

### Mistake 2: Putting a mutable object in a class attribute.

A list or dict in the class body is shared by every object. One object's `append` shows up everywhere. Create it in `__init__` if each object should have its own.

### Mistake 3: Expecting an instance assignment to affect other objects.

`a.rate = 0.5` only changes `a`. If you wanted to change the global rate, assign on the class.

### Mistake 4: Hard-coding the class name in subclasses.

`Employee.count += 1` always updates `Employee`, even when the object is a subclass. Use `type(self)` if each subclass should count separately.

---

## 9. Edge cases

### 1. Class attributes can be reached from the class without any object.

`Employee.company` works even if no Employee exists yet. This is why they suit constants.

### 2. Changing the class later affects existing objects.

Objects that do not have their own value see the new class value immediately, because lookup happens each time.

### 3. Subclasses inherit class attributes.

A subclass reads the parent's value until it defines its own. Assigning on the subclass shadows the parent for that subclass only.

### 4. Methods and class attributes share one namespace.

A class attribute named `total` and a method named `total` cannot both exist; the later definition wins.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Instance Attributes | Per-object values |
| Class Methods | Methods that work with the class |
| Attribute Lookup | Search order |
| Constants | Uppercase naming convention |
| Inheritance | Subclasses inherit them |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the `self.count += 1` trap.
- [ ] I can choose between class and instance attributes.
