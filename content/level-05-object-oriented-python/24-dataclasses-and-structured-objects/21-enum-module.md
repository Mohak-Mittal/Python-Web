---
title: "enum Module"
type: python-concept
level: 5
topic: 24
tags: [enum-module]
---

## 1. What is it?

**The `enum` module (Python 3.4+) provides classes for creating sets of named constants, called enumerations.**

```python
from enum import Enum

class Color(Enum):
    RED = 1
    GREEN = 2
    BLUE = 3

print(Color.RED, Color.RED.name, Color.RED.value)
print(list(Color))
```

```text
Color.RED RED 1
[<Color.RED: 1>, <Color.GREEN: 2>, <Color.BLUE: 3>]
```

---

## 2. Why does it exist?

Magic numbers and strings (`status = 2`, `"red"`) cause typos and unclear code. Enums give meaningful names, safe comparison and a complete list of allowed values.

---

## 3. When should I use it?

Use enums for fixed sets of choices: states, modes, directions, permissions, categories.

---

## 4. How does it work?

### What the module offers

| Class | Purpose |
|---|---|
| `Enum` | basic named constants |
| `IntEnum` | members that are also ints |
| `StrEnum` | members that are also strings (3.11+) |
| `Flag` | combinable bit flags |
| `IntFlag` | bit flags that are also ints |
| `auto()` | automatic values |
| `unique` | decorator rejecting aliases |
| `EnumMeta` / `EnumType` | the metaclass |

### Common operations

```python
print(Color(2), Color["BLUE"], Color.RED in Color)
print(len(Color), [m.name for m in Color])
print(Color.RED is Color(1), Color.RED == Color.RED)
```

```text
Color.GREEN Color.BLUE True
3 ['RED', 'GREEN', 'BLUE']
True True
```

### Membership is strict

```python
Color(99)
```

```text
ValueError: 99 is not a valid Color
```

### Auto values

```python
from enum import auto
class Level(Enum):
    LOW = auto()
    HIGH = auto()
print([(m.name, m.value) for m in Level])
```

```text
[('LOW', 1), ('HIGH', 2)]
```

---

## 5. Syntax and rules

```python
from enum import Enum, IntEnum, StrEnum, Flag, IntFlag, auto, unique

class Name(Enum):
    MEMBER = value
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Replacing magic strings

```python
class Status(Enum):
    PENDING = "pending"
    DONE = "done"

def describe(s: Status):
    if s is Status.DONE:
        return "finished"
    return "waiting"

print(describe(Status.DONE), describe(Status("pending")))
```

```text
finished waiting
```

### Example 2: Using members as dict keys

```python
prices = {Color.RED: 10, Color.BLUE: 20}
print(prices[Color.RED])
```

```text
10
```

### Example 3: Comparing with plain values

```python
print(Color.RED == 1, Color.RED.value == 1)
```

```text
False True
```

### Example 4: Practice

Create a `Direction` enum with NORTH, EAST, SOUTH, WEST and a function that returns the opposite direction.

---

## 8. Common mistakes

### Mistake 1: Comparing members with raw values.

`Color.RED == 1` is `False` for a plain `Enum`. Use `.value` or `IntEnum`.

### Mistake 2: Using `==` instead of `is` thoughtlessly.

Both work, but `is` states that members are singletons.

### Mistake 3: Making new members at runtime.

Enums are fixed. Use `Color(value)` to look up existing ones.

### Mistake 4: Using mutable values.

Values such as lists become unhashable members; prefer simple immutable values.

---

## 9. Edge cases

### 1. Order and iteration.

Iterating gives members in definition order; aliases are skipped.

### 2. Enums are not orderable by default.

`Color.RED < Color.BLUE` raises `TypeError`.

### 3. Names are case-sensitive.

`Color["red"]` raises `KeyError`.

### 4. Members are hashable singletons.

They are safe as dict keys and set members.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Enum | Basic class |
| IntEnum | Int-compatible |
| StrEnum | String-compatible |
| Flag | Combinable flags |
| Constants | Alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define enums and look up members.
- [ ] I can list the main classes in the module.
