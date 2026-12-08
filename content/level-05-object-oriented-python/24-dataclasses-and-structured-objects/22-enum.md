---
title: "Enum"
type: python-concept
level: 5
topic: 24
tags: [enum]
---

## 1. What is it?

**`Enum` is the base class for enumerations. Each member has a **name**, a **value**, and exists exactly once (members are singletons).**

```python
from enum import Enum

class Planet(Enum):
    MERCURY = (3.303e+23, 2.4397e6)
    EARTH = (5.976e+24, 6.37814e6)

    def __init__(self, mass, radius):
        self.mass, self.radius = mass, radius

    @property
    def gravity(self):
        return 6.67300e-11 * self.mass / (self.radius ** 2)

print(round(Planet.EARTH.gravity, 2))
```

```text
9.8
```

---

## 2. Why does it exist?

Enumerations make code self-documenting and prevent invalid values. Members can carry data and behaviour, which a set of constants cannot.

---

## 3. When should I use it?

Use `Enum` for a closed set of alternatives where members need not behave like numbers or strings.

---

## 4. How does it work?

### Access

```python
class Color(Enum):
    RED = 1
    GREEN = 2
    CRIMSON = 1            # alias of RED

print(Color.RED.name, Color.RED.value)
print(Color(1), Color["GREEN"])
print(Color.CRIMSON is Color.RED, list(Color))
print(Color.__members__.keys())
```

```text
RED 1
Color.RED Color.GREEN
True [<Color.RED: 1>, <Color.GREEN: 2>]
dict_keys(['RED', 'GREEN', 'CRIMSON'])
```

### Aliases and `@unique`

Two names with the same value make the second an alias. `@unique` forbids that:

```python
from enum import unique
@unique
class Bad(Enum):
    A = 1
    B = 1
```

```text
ValueError: duplicate values found in <enum 'Bad'>: B -> A
```

### Methods and class methods

```python
class Weekday(Enum):
    MON = 1
    SAT = 6
    SUN = 7
    @property
    def is_weekend(self): return self in (Weekday.SAT, Weekday.SUN)
    @classmethod
    def parse(cls, text): return cls[text.upper()]

print(Weekday.SAT.is_weekend, Weekday.parse("mon"))
```

```text
True Weekday.MON
```

### Immutable

```python
Color.RED = 5
```

```text
AttributeError: cannot reassign member 'RED'
```

### No subclassing of enums that have members

```python
class More(Color):
    BLUE = 3
```

```text
TypeError: <enum 'More'> cannot extend <enum 'Color'>
```

---

## 5. Syntax and rules

```python
class Name(Enum):
    A = 1
    B = 2
    def method(self): ...

Name(1); Name["A"]; Name.A.name; Name.A.value
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: auto() and custom _generate_next_value_

```python
from enum import auto
class Mode(Enum):
    def _generate_next_value_(name, start, count, last_values):
        return name.lower()
    READ = auto()
    WRITE = auto()
print([m.value for m in Mode])
```

```text
['read', 'write']
```

### Example 2: Hashable keys

```python
handlers = {Color.RED: "stop", Color.GREEN: "go"}
print(handlers[Color.GREEN])
```

```text
go
```

### Example 3: Unknown name

```python
Color["PURPLE"]
```

```text
KeyError: 'PURPLE'
```

### Example 4: Practice

Create `OrderStatus` with `NEW`, `PAID`, `SHIPPED` and a method `can_cancel()` returning True only for `NEW` and `PAID`.

---

## 8. Common mistakes

### Mistake 1: Using `==` with raw values.

`Color.RED == 1` is `False`. Compare members, or use `.value`.

### Mistake 2: Duplicate values by accident.

A second name with the same value becomes an alias, not a new member. Use `@unique` to detect it.

### Mistake 3: Trying to instantiate.

`Color()` without argument fails; call it with a value: `Color(1)`.

### Mistake 4: Defining members after the class.

Enums are fixed once created.

---

## 9. Edge cases

### 1. Definition order is iteration order.

Aliases are not listed by iteration, but appear in `__members__`.

### 2. Falsy values.

Members are truthy by default even if their value is `0`; define `__bool__` to change it.

### 3. Members of different enums never equal.

Even with equal values they are different objects.

### 4. Python 3.12 membership.

`1 in Color` works with values (it changed in 3.12; before it raised a `TypeError` for non-members).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| enum Module | Overview |
| IntEnum | Int members |
| StrEnum | String members |
| Flag | Combinable |
| Properties | Computed members |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write an enum with methods and look up members.
- [ ] I can explain aliases and `@unique`.
