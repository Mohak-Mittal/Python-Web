---
title: "Class Patterns"
type: python-concept
level: 2
topic: 6
tags: [class-patterns]
---

## 1. What is it?

**A class pattern matches an object by its class and optionally by its attributes.**

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(0, 5)
match p:
    case Point(x=0, y=y):
        print("on the y-axis at", y)
```

Output:

```text
on the y-axis at 5
```

---

## 2. Why does it exist?

It checks the **type** and takes the **attributes** apart in one step, which is cleaner than `isinstance()` plus attribute reads.

---

## 3. When should I use it?

Use it when handling different object types (shapes, tokens, events) or values of built-in classes.

---

## 4. How does it work?

### Keyword form

```python
case Point(x=0, y=0):
case Point(x=px):            # capture attribute x as px
```

### Positional form needs `__match_args__`

```python
class Point:
    __match_args__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

match Point(1, 2):
    case Point(a, b):
        print(a, b)
```

`dataclasses` define `__match_args__` automatically.

```python
from dataclasses import dataclass

@dataclass
class Circle:
    r: float

@dataclass
class Rect:
    w: float
    h: float

def area(shape):
    match shape:
        case Circle(r):
            return 3.14 * r * r
        case Rect(w, h):
            return w * h

print(area(Rect(2, 3)))
```

Output:

```text
6
```

### Built-in classes

```python
match 5:
    case int():
        print("int")
match "hi":
    case str(s):
        print("string", s)
```

---

## 5. Syntax and rules

```text
case ClassName():
case ClassName(attr=pattern):
case ClassName(p1, p2):   # needs __match_args__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Type switch

```python
def describe(x):
    match x:
        case int():
            return "integer"
        case str():
            return "text"
        case list():
            return "list"
        case _:
            return "other"

print(describe([1]))
```

### Example 2: With attributes

```python
from dataclasses import dataclass

@dataclass
class User:
    name: str
    admin: bool

match User("Asha", True):
    case User(admin=True, name=n):
        print(n, "is an admin")
```

### Example 3: Nested

```python
match [Rect(1, 2), Circle(3)]:
    case [Rect(), Circle()]:
        print("rect then circle")
```

(Uses the classes from above.)

### Example 4: Practice

Create `Dog` and `Cat` classes and match them to print different sounds.

---

## 8. Common mistakes

### Mistake 1: Forgetting the brackets

`case Point:` captures a name; write `case Point():`.

### Mistake 2: Positional patterns without `__match_args__`

`TypeError`.

### Mistake 3: Expecting instantiation

A class pattern does not create objects.

---

## 9. Edge cases

### 1. Subclasses match too

Like `isinstance`.

### 2. Missing attributes cause no match.

### 3. Dotted class names work

`case shapes.Circle():`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isinstance() | Manual alternative |
| dataclasses | Provide `__match_args__` |
| Sequence / Mapping Patterns | Other structure patterns |
| Object-Oriented Python | Level 05 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can match objects by class and attributes.
- [ ] I know how positional patterns work.
