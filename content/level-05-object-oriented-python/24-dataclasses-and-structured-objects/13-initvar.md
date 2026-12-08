---
title: "InitVar"
type: python-concept
level: 5
topic: 24
tags: [initvar]
---

## 1. What is it?

**`InitVar[T]` marks a dataclass pseudo-field that is accepted by `__init__` and passed to `__post_init__`, but is **not** stored on the object.**

```python
from dataclasses import dataclass, field, InitVar

@dataclass
class User:
    name: str
    password: InitVar[str]
    hashed: str = field(init=False)

    def __post_init__(self, password):
        self.hashed = f"hash({password})"

u = User("Asha", "secret")
print(u)
print(hasattr(u, "password"))
```

```text
User(name='Asha', hashed='hash(secret)')
False
```

---

## 2. Why does it exist?

Some inputs are needed only to build the object (a raw password, a database connection used to load data). `InitVar` lets them take part in construction without becoming permanent attributes.

---

## 3. When should I use it?

Use it for one-time inputs: secrets to hash, config used to compute fields, lookup helpers.

---

## 4. How does it work?

### Rules

1. Annotate with `InitVar[type]`.
2. It becomes a parameter of `__init__` in field order.
3. It is passed to `__post_init__` as a positional argument, in declaration order.
4. It is not in `fields()`, `repr`, `eq`, `asdict()`.

```python
from dataclasses import fields
print([f.name for f in fields(User)])
```

```text
['name', 'hashed']
```

### With a default

```python
@dataclass
class Report:
    title: str
    verbose: InitVar[bool] = False
    lines: list = field(default_factory=list)
    def __post_init__(self, verbose):
        if verbose:
            self.lines.append("verbose mode on")

print(Report("R", verbose=True))
```

```text
Report(title='R', lines=['verbose mode on'])
```

### A default creates a class attribute

When an `InitVar` has a default, that default is visible as a class attribute (`Report.verbose`).

---

## 5. Syntax and rules

```python
from dataclasses import InitVar

@dataclass
class C:
    x: InitVar[int]
    def __post_init__(self, x): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Several InitVars in order

```python
@dataclass
class Box:
    w: int
    unit_w: InitVar[str]
    unit_h: InitVar[str]
    label: str = field(init=False)
    def __post_init__(self, unit_w, unit_h):
        self.label = f"{self.w}{unit_w}/{unit_h}"
print(Box(5, "cm", "in"))
```

```text
Box(w=5, label='5cm/in')
```

### Example 2: Missing in __post_init__ signature

```python
@dataclass
class Bad:
    x: InitVar[int]
    def __post_init__(self): pass
Bad(1)
```

```text
TypeError: Bad.__post_init__() takes 1 positional argument but 2 were given
```

### Example 3: Not an attribute

```python
User("A", "p").password
```

```text
AttributeError: 'User' object has no attribute 'password'
```

### Example 4: Practice

Create `Circle(radius_or_diameter: InitVar[float], is_diameter: InitVar[bool]=False)` that stores only the radius.

---

## 8. Common mistakes

### Mistake 1: Expecting the value on the object.

`obj.password` raises `AttributeError`. Store what you need in `__post_init__`.

### Mistake 2: Wrong `__post_init__` signature.

Parameters must match the `InitVar` fields in order, otherwise `TypeError`.

### Mistake 3: Using `InitVar` with `replace()`.

`replace()` raises `ValueError: InitVar 'x' must be specified with replace()`; pass it again.

### Mistake 4: Forgetting to import `InitVar`.

It lives in `dataclasses`, not `typing`.

---

## 9. Edge cases

### 1. Not included in `__eq__` or `__repr__`.

Only real fields are.

### 2. Not in `asdict()`.

It has no stored value to export.

### 3. Positional order.

`InitVar` and normal fields keep declaration order in `__init__`.

### 4. Type checkers understand it.

`InitVar[int]` is treated as `int` for the parameter.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __post_init__() | Receives them |
| field() | `init=False` |
| Dataclass Fields | Normal fields |
| replace() | Must pass again |
| asdict() | Excluded |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `InitVar` for one-time constructor inputs.
- [ ] I can write a matching `__post_init__`.
