---
title: "__repr__()"
type: python-method
level: 5
topic: 23
tags: [repr]
---

## 1. What is it?

**`__repr__` returns an unambiguous text description of an object, meant for developers. Ideally it looks like the code that would re-create the object.**

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    def __repr__(self):
        return f"Point({self.x!r}, {self.y!r})"

p = Point(1, 2)
print(repr(p), [p])
```

```text
Point(1, 2) [Point(1, 2)]
```

---

## 2. Why does it exist?

Debugging, logging, tracebacks, the interactive prompt and containers all use `repr`. A good one saves a lot of time.

---

## 3. When should I use it?

Define it for almost every class you write. If you define only one text method, make it `__repr__`.

---

## 4. How does it work?

### Style rules

1. Prefer `ClassName(args)` that could be pasted into code.
2. Use `!r` on values so strings show quotes.
3. If that is impossible, use `<ClassName ...>` with key details.
4. Use `type(self).__name__` so subclasses show correctly.

```python
class Account:
    def __init__(self, owner, bal): self.owner, self.bal = owner, bal
    def __repr__(self):
        return f"{type(self).__name__}(owner={self.owner!r}, bal={self.bal!r})"

class Savings(Account): pass
print(Savings("Asha", 100))
```

```text
Savings(owner='Asha', bal=100)
```

### Round-trip test

```python
a = Account("Asha", 100)
b = eval(repr(a))
print(b.owner, b.bal)
```

```text
Asha 100
```

### Default repr

Without `__repr__` you get the class name and a memory address, which says nothing about the data.

### Recursion guard

`reprlib.recursive_repr` protects objects that contain themselves.

---

## 5. Syntax and rules

```python
def __repr__(self) -> str:
    return f"{type(self).__name__}({self.a!r}, {self.b!r})"
```

---

## 6. Parameters and return values

- Only `self`; must return a `str`.

---

## 7. My practical examples

### Example 1: Used in containers

```python
print([Account("A", 1), Account("B", 2)])
```

```text
[Account(owner='A', bal=1), Account(owner='B', bal=2)]
```

### Example 2: !r vs plain

```python
name = "Rex"
print(f"{name}", f"{name!r}")
```

```text
Rex 'Rex'
```

### Example 3: Shared by str

```python
print(str(a), "|", repr(a))
```

```text
Account(owner='Asha', bal=100) | Account(owner='Asha', bal=100)
```

### Example 4: Practice

Add a `__repr__` to a `Rectangle` class and test `eval(repr(r)) == r` after adding `__eq__`.

---

## 8. Common mistakes

### Mistake 1: Forgetting `!r`.

`Point(Rex)` hides that the value was a string. With `!r` you see `Point('Rex')`.

### Mistake 2: Hard-coding the class name.

A subclass would still print the parent's name. Use `type(self).__name__`.

### Mistake 3: Leaking secrets.

Reprs end up in logs. Never include passwords or tokens.

### Mistake 4: Making it expensive or fragile.

Reprs run in debuggers and error handlers; they must not raise or take long.

---

## 9. Edge cases

### 1. Truncate big data.

Use `reprlib` for huge collections.

### 2. Cycles.

Objects referring to each other can recurse forever without `recursive_repr`.

### 3. `ascii()` escapes non-ASCII.

It calls `repr` and escapes.

### 4. `__repr__` must be on the class.

Special method lookup applies.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __str__() | User text |
| Dataclasses | Auto repr |
| Dunder Methods Overview | Text family |
| Logging | Where reprs appear |
| Debugging | Why repr matters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write helpful `__repr__` methods.
- [ ] I can explain the difference from `__str__`.
