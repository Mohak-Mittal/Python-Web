---
title: "Dataclass Defaults"
type: python-concept
level: 5
topic: 24
tags: [dataclass-defaults]
---

## 1. What is it?

**A default is the value used when the caller does not supply a field. Write simple defaults with `=`; use `default_factory` for mutable ones.**

```python
from dataclasses import dataclass

@dataclass
class Settings:
    theme: str = "light"
    size: int = 12
    debug: bool = False

print(Settings(), Settings(theme="dark"))
```

```text
Settings(theme='light', size=12, debug=False) Settings(theme='dark', size=12, debug=False)
```

---

## 2. Why does it exist?

Defaults make constructors flexible and keep objects valid when optional data is missing.

---

## 3. When should I use it?

Give a default to anything optional. Put required fields first.

---

## 4. How does it work?

### Immutable defaults are fine

Numbers, strings, `None`, tuples and frozen objects can be used directly.

### Mutable defaults are rejected

```python
@dataclass
class Bad:
    tags: list = []
```

```text
ValueError: mutable default <class 'list'> for field tags is not allowed: use default_factory
```

Python raises `ValueError: mutable default <class 'list'> for field tags is not allowed: use default_factory`.

### The fix

```python
from dataclasses import field

@dataclass
class Good:
    tags: list = field(default_factory=list)

a, b = Good(), Good()
a.tags.append("x")
print(a.tags, b.tags)
```

```text
['x'] []
```

### Using `None` as a placeholder

```python
from typing import Optional
@dataclass
class Node:
    value: int
    next: Optional["Node"] = None

print(Node(1, Node(2)))
```

```text
Node(value=1, next=Node(value=2, next=None))
```

### What counts as mutable?

Since Python 3.11 the check rejects any default whose class is **unhashable** (`list`, `dict`, `set`, and also unhashable custom dataclass instances).

---

## 5. Syntax and rules

```python
field1: int = 0
field2: list = field(default_factory=list)
field3: str | None = None
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Computed default with a factory

```python
from datetime import date
@dataclass
class Entry:
    text: str
    created: date = field(default_factory=lambda: date(2025, 1, 1))
print(Entry("hi"))
```

```text
Entry(text='hi', created=datetime.date(2025, 1, 1))
```

### Example 2: Dataclass as default needs a factory

```python
@dataclass
class Inner:
    v: int = 0
@dataclass
class Outer:
    inner: Inner = field(default_factory=Inner)
print(Outer())
```

```text
Outer(inner=Inner(v=0))
```

### Example 3: Required after optional

```python
@dataclass
class Wrong:
    a: int = 1
    b: int
```

```text
TypeError: non-default argument 'b' follows default argument
```

### Example 4: Practice

Create a `Playlist` with a required name and an optional list of songs that is separate for each object.

---

## 8. Common mistakes

### Mistake 1: Mutable default.

Always use `default_factory` for lists, dicts and sets.

### Mistake 2: Shared default object.

`inner: Inner = Inner()` can raise `ValueError` in 3.11+ if `Inner` is unhashable; even when allowed it would be shared. Use a factory.

### Mistake 3: Using `None` and forgetting to handle it.

`items: list = None` makes `len(obj.items)` fail. Prefer `default_factory`.

### Mistake 4: Default before required.

`TypeError: non-default argument follows default argument`. Reorder fields or use `kw_only`.

---

## 9. Edge cases

### 1. Defaults are evaluated once.

A call like `datetime.now()` as a plain default is fixed at class creation. Use `default_factory`.

### 2. Defaults and `replace()`.

`replace()` keeps current values, not defaults.

### 3. Class attribute default.

A default is also stored as a class attribute (`Settings.theme`), except for `default_factory`.

### 4. `field(default=...)` equals plain `=`.

They are equivalent for simple values.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| default_factory | For mutable values |
| field() | Per-field control |
| Dataclass Fields | Ordering rules |
| Mutable Dataclass Objects | Shared state |
| Object References | Why sharing is risky |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can give safe defaults to every field.
- [ ] I can explain the mutable default rule.
