---
title: "Constants"
type: python-concept
level: 1
topic: 2
tags: [constants]
---

## 1. What is it?

**A constant is a value that is meant to stay the same while the program runs.**

Python has **no real constants**. By convention, programmers write the name in **UPPER_CASE** to say "please do not change this."

```python
PI = 3.14159
MAX_ATTEMPTS = 3
```

Python will not stop you from changing them, so the rule is a promise between programmers.

---

## 2. Why does it exist?

Constants give meaning to "magic numbers." Compare:

```python
total = price * 1.18        # what is 1.18?
```

```python
GST_RATE = 1.18
total = price * GST_RATE    # clear
```

If the value changes, you edit it in one place.

---

## 3. When should I use it?

Use constants for:

- Fixed settings (maximum size, timeout).
- Maths values (`PI`, `GRAVITY`).
- Fixed messages or file names.
- Anything repeated in many places.

---

## 4. How does it work?

### Write them at the top of the file

```python
TAX_RATE = 0.18
SHOP_NAME = "Python Store"

def price_with_tax(price):
    return price + price * TAX_RATE

print(SHOP_NAME)
print(price_with_tax(100))
```

Output:

```text
Python Store
118.0
```

### Real constants in the standard library

```python
import math
print(math.pi)
```

### Making something harder to change

| Tool | Idea |
|---|---|
| Tuple instead of list | Cannot be changed |
| `frozenset` | Unchangeable set |
| `typing.Final` | Tells type checkers not to reassign |
| `enum.Enum` | Fixed named members |
| `types.MappingProxyType` | Read-only view of a dictionary |

```python
from typing import Final

MAX_USERS: Final = 100
```

A type checker such as `mypy` will warn if you reassign it, but Python itself will not.

---

## 5. Syntax and rules

Rules:

1. Name in `UPPER_CASE_WITH_UNDERSCORES`.
2. Define at the top of a module, after imports.
3. Do not change the value later.
4. Prefer immutable types (numbers, strings, tuples).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Circle area

```python
PI = 3.14159

def circle_area(radius):
    return PI * radius * radius

print(circle_area(2))
```

Output:

```text
12.56636
```

### Example 2: Fixed list as tuple

```python
WEEKDAYS = ("Mon", "Tue", "Wed", "Thu", "Fri")
print(WEEKDAYS[0])
```

### Example 3: Enum for fixed choices

```python
from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2

print(Color.RED.name)
```

### Example 4: Practice

Take a program with the number `0.07` in five places and replace it with a constant.

---

## 8. Common mistakes

### Mistake 1: Thinking UPPER_CASE locks the value

It does not. It is only a convention.

### Mistake 2: Using a list for a constant

A list can still be changed. Use a tuple.

### Mistake 3: Scattering magic numbers

Put them in named constants.

---

## 9. Edge cases

### 1. Mutable constants

`COLORS = ["red"]` can still be appended to.

### 2. Constants across files

Put shared constants in one module, such as `config.py`.

### 3. `Final` is only a hint

It is checked by tools, not by Python itself.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Variable | A value that can change |
| Naming Conventions | UPPER_CASE for constants |
| Immutable | Cannot be changed in place |
| Enum | A set of fixed named values |
| typing.Final | Hint that a name should not be reassigned |
| Magic number | Unexplained number in code |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I write constants in UPPER_CASE.
- [ ] I replace magic numbers with names.
- [ ] I know `Final`, tuples and Enum as tools.
