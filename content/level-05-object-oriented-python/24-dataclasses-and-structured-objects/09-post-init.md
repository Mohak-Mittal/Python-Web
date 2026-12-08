---
title: "__post_init__()"
type: python-method
level: 5
topic: 24
tags: [post-init]
---

## 1. What is it?

**`__post_init__` is a method that a dataclass calls automatically at the end of the generated `__init__`. Use it for validation and for computing derived fields.**

```python
from dataclasses import dataclass, field

@dataclass
class Rectangle:
    w: float
    h: float
    area: float = field(init=False)

    def __post_init__(self):
        if self.w <= 0 or self.h <= 0:
            raise ValueError("sides must be positive")
        self.area = self.w * self.h

print(Rectangle(2, 3))
```

```text
Rectangle(w=2, h=3, area=6)
```

---

## 2. Why does it exist?

The generated `__init__` only assigns fields. Real classes also need checks, conversions and calculated values; `__post_init__` provides that hook without rewriting `__init__`.

---

## 3. When should I use it?

Use it to validate input, normalise values (strip, lower-case), compute `init=False` fields, copy mutable arguments, and receive `InitVar` values.

---

## 4. How does it work?

### Call order

`__init__` assigns all fields -> then calls `self.__post_init__()` (with any `InitVar` arguments).

### Normalisation

```python
@dataclass
class User:
    email: str
    def __post_init__(self):
        self.email = self.email.strip().lower()

print(User("  ASHA@Mail.com "))
```

```text
User(email='asha@mail.com')
```

### Receiving InitVar values

```python
from dataclasses import InitVar
@dataclass
class Account:
    owner: str
    password: InitVar[str]
    hashed: str = field(init=False)
    def __post_init__(self, password):
        self.hashed = f"hash({password})"

print(Account("Asha", "pw"))
```

```text
Account(owner='Asha', hashed='hash(pw)')
```

### Inheritance

Subclass `__post_init__` must call `super().__post_init__()` if the parent has one.

```python
@dataclass
class Base:
    a: int
    def __post_init__(self): print("Base post_init")
@dataclass
class Child(Base):
    b: int = 0
    def __post_init__(self):
        super().__post_init__()
        print("Child post_init")
Child(1)
```

```text
Base post_init
Child post_init
```

---

## 5. Syntax and rules

```python
def __post_init__(self, init_var1, init_var2):   # one parameter per InitVar (none if no InitVar)
    ...
```

---

## 6. Parameters and return values

- `self`, plus one argument for each `InitVar` field, in order.
- Return value is ignored.

---

## 7. My practical examples

### Example 1: Validation error

```python
Rectangle(-1, 2)
```

```text
ValueError: sides must be positive
```

### Example 2: Copy a list argument

```python
@dataclass
class Team:
    members: list
    def __post_init__(self): self.members = list(self.members)

src = ["a"]
t = Team(src)
src.append("b")
print(t.members)
```

```text
['a']
```

### Example 3: Frozen classes need object.__setattr__

```python
@dataclass(frozen=True)
class Slug:
    title: str
    slug: str = field(init=False)
    def __post_init__(self):
        object.__setattr__(self, "slug", self.title.lower().replace(" ", "-"))
print(Slug("Hello World"))
```

```text
Slug(title='Hello World', slug='hello-world')
```

### Example 4: Practice

Create `Temperature(celsius)` with `__post_init__` rejecting values below absolute zero.

---

## 8. Common mistakes

### Mistake 1: Expecting validation on later assignment.

`__post_init__` runs only at creation. `obj.w = -5` later is not checked; use properties or `__setattr__`.

### Mistake 2: Forgetting `super().__post_init__()`.

The parent's checks do not run.

### Mistake 3: Wrong signature with `InitVar`.

If an `InitVar` exists, `__post_init__` must accept it, otherwise `TypeError: ... takes 1 positional argument but 2 were given`.

### Mistake 4: Assigning in a frozen class normally.

It raises `FrozenInstanceError`; use `object.__setattr__`.

---

## 9. Edge cases

### 1. `replace()` calls it again.

`dataclasses.replace(obj, ...)` builds a new object through `__init__`, so validation and derived values run again.

### 2. Not called if you define your own `__init__`.

It is part of the generated `__init__`.

### 3. Order of `InitVar` parameters.

They appear in field declaration order.

### 4. Defaults for `InitVar`.

An `InitVar` default also becomes a class attribute.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| InitVar | Init-only values |
| field() | `init=False` |
| Frozen Dataclasses | Setting derived fields |
| replace() | Re-runs it |
| __init__() | Generated caller |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate and derive values in `__post_init__`.
- [ ] I can combine it with `InitVar`.
