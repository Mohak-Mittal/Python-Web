---
title: "kw_only=True"
type: python-concept
level: 5
topic: 24
tags: [kw-only-true]
---

## 1. What is it?

**`kw_only=True` makes dataclass fields keyword-only: callers must write `Class(name="x")` instead of passing values by position. Available from Python 3.10.**

```python
from dataclasses import dataclass

@dataclass(kw_only=True)
class User:
    name: str
    age: int = 0
    admin: bool = False

print(User(name="Asha", admin=True))
```

```text
User(name='Asha', age=0, admin=True)
```

```python
User("Asha")
```

```text
TypeError: User.__init__() takes 1 positional argument but 2 were given
```

---

## 2. Why does it exist?

Many positional arguments are easy to mix up (`Config(True, False, 5)`). Keyword-only arguments make calls self-explanatory, and they also remove the "default before required" ordering restriction.

---

## 3. When should I use it?

Use it for classes with many fields, optional flags, or when inheritance would otherwise create ordering errors.

---

## 4. How does it work?

### Three ways

1. Whole class: `@dataclass(kw_only=True)`.
2. One field: `field(kw_only=True)`.
3. Marker: `_: KW_ONLY` makes **all following fields** keyword-only.

```python
from dataclasses import KW_ONLY, field

@dataclass
class Request:
    url: str
    _: KW_ONLY
    timeout: int = 30
    retries: int = 3

print(Request("x.com", retries=5))
```

```text
Request(url='x.com', timeout=30, retries=5)
```

### Order restriction lifted

Keyword-only fields may have required values after defaulted ones:

```python
@dataclass
class Mixed:
    a: int = 1
    b: int = field(kw_only=True)

print(Mixed(b=2))
```

```text
Mixed(a=1, b=2)
```

### Inheritance

A base with defaults and a child with required fields works when the child is `kw_only`.

---

## 5. Syntax and rules

```python
@dataclass(kw_only=True)
class C: ...

@dataclass
class D:
    a: int
    _: KW_ONLY
    b: int = 0
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Positional not allowed

```python
Request("x.com", 10)
```

```text
TypeError: Request.__init__() takes 2 positional arguments but 3 were given
```

### Example 2: Mixing positional and keyword-only

```python
print(Request("a.com", timeout=5))
```

```text
Request(url='a.com', timeout=5, retries=3)
```

### Example 3: In __match_args__

```python
print(Request.__match_args__, User.__match_args__)
```

```text
('url',) ()
```

### Example 4: Practice

Create a `Connection` dataclass with `host` positional and `port`, `ssl`, `timeout` keyword-only.

---

## 8. Common mistakes

### Mistake 1: Using it on Python 3.9 or older.

`kw_only` arrived in 3.10; older versions raise `TypeError: dataclass() got an unexpected keyword argument`.

### Mistake 2: Forgetting the marker affects all later fields.

Every field after `_: KW_ONLY` becomes keyword-only, even ones you meant to leave positional.

### Mistake 3: Calling with positional arguments out of habit.

`User("Asha")` raises `TypeError: takes 1 positional argument but 2 were given`.

### Mistake 4: Naming the marker field something used later.

`_` is conventional; names do not become fields, but avoid reusing it for other things.

---

## 9. Edge cases

### 1. `match` patterns ignore keyword-only fields.

They are not in `__match_args__`, so positional patterns cannot use them (keyword patterns still work).

### 2. `replace()` works.

It passes values as keyword arguments.

### 3. Field order in repr is unchanged.

Keyword-only fields keep their declared order.

### 4. Subclass default.

A child can switch `kw_only` on without changing the parent.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| field() | Per-field `kw_only` |
| Dataclass Inheritance | Order fix |
| @dataclass | Options |
| Function Parameters | Keyword-only parameters |
| Pattern Matching | `__match_args__` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make fields keyword-only in three ways.
- [ ] I can fix the default-ordering problem with it.
