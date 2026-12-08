---
title: "default_factory"
type: python-concept
level: 5
topic: 24
tags: [default-factory]
---

## 1. What is it?

**`default_factory` is a function (or class) that dataclasses call to create a fresh default value for **each** new object.**

```python
from dataclasses import dataclass, field

@dataclass
class Team:
    name: str
    members: list = field(default_factory=list)

a, b = Team("A"), Team("B")
a.members.append("Asha")
print(a.members, b.members)
```

```text
['Asha'] []
```

---

## 2. Why does it exist?

It solves the shared-mutable-default problem: every instance gets its own list, dict, set or other object.

---

## 3. When should I use it?

Use it for any default that is mutable or computed at object creation time (current time, a new id, a new nested object).

---

## 4. How does it work?

### What is allowed

Any zero-argument callable: `list`, `dict`, `set`, a class, a `lambda`, or a function.

```python
import itertools
counter = itertools.count(1)

@dataclass
class Ticket:
    id: int = field(default_factory=lambda: next(counter))
    tags: set = field(default_factory=set)

print(Ticket(), Ticket())
```

```text
Ticket(id=1, tags=set()) Ticket(id=2, tags=set())
```

### Factory vs default

`field(default=...)` and `field(default_factory=...)` cannot be used together:

```python
field(default=1, default_factory=int)
```

```text
ValueError: cannot specify both default and default_factory
```

### Lazy defaults based on earlier fields

A factory takes **no arguments**, so it cannot see other fields. Compute dependent values in `__post_init__`:

```python
@dataclass
class Rect:
    w: int
    h: int
    area: int = field(init=False)
    def __post_init__(self): self.area = self.w * self.h
print(Rect(2, 3))
```

```text
Rect(w=2, h=3, area=6)
```

### Not in `__init__` signature

A factory field is still an `__init__` parameter; callers may pass their own value to replace it.

---

## 5. Syntax and rules

```python
x: list = field(default_factory=list)
y: dict = field(default_factory=dict)
z: Inner = field(default_factory=Inner)
```

---

## 6. Parameters and return values

- `default_factory`: callable with **no** arguments returning the default.
- Cannot combine with `default=`.

---

## 7. My practical examples

### Example 1: Nested dataclass

```python
@dataclass
class Address:
    city: str = "Unknown"
@dataclass
class Person:
    name: str
    address: Address = field(default_factory=Address)

print(Person("Asha"))
```

```text
Person(name='Asha', address=Address(city='Unknown'))
```

### Example 2: Independent objects

```python
p, q = Person("A"), Person("B")
p.address.city = "Delhi"
print(q.address.city)
```

```text
Unknown
```

### Example 3: Override at call time

```python
print(Team("X", members=["Z"]))
```

```text
Team(name='X', members=['Z'])
```

### Example 4: Practice

Make a `Log` dataclass whose `entries` list is new for each instance and whose `created` field is a fixed timestamp factory (use a lambda returning a constant).

---

## 8. Common mistakes

### Mistake 1: Passing the result instead of the callable.

`default_factory=list()` passes `[]`, not a function. You get `TypeError: 'list' object is not callable`.

### Mistake 2: Using a factory that needs arguments.

The factory is called with no arguments. Wrap it in `lambda: func(arg)`.

### Mistake 3: Combining `default` and `default_factory`.

`ValueError: cannot specify both default and default_factory`.

### Mistake 4: Expecting the factory to see other fields.

Use `__post_init__` for dependent values.

---

## 9. Edge cases

### 1. `repr` shows the factory value.

The generated value appears in `repr` like any other.

### 2. No class attribute.

Unlike simple defaults, a factory field has no class-level attribute.

### 3. Frozen classes can use factories.

The value is created during `__init__`.

### 4. Same object for equal calls.

A factory like `lambda: SHARED` that returns the same object each time defeats its purpose.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dataclass Defaults | Rules |
| field() | Where it is set |
| __post_init__() | Dependent values |
| Mutable Dataclass Objects | Why it matters |
| Object References | Sharing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `default_factory` for lists, dicts and objects.
- [ ] I can avoid the callable-versus-result mistake.
