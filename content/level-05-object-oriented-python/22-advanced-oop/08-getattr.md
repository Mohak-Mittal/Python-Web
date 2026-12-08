---
title: "getattr()"
type: python-function
level: 5
topic: 22
tags: [getattr]
---

## 1. What is it?

**`getattr(obj, "name", default)` reads an attribute whose name is stored in a string, with an optional default if it is missing.**

```python
class User:
    def __init__(self):
        self.name = "Asha"

u = User()
print(getattr(u, "name"))
print(getattr(u, "age", "unknown"))
```

```text
Asha
unknown
```

---

## 2. Why does it exist?

Dot syntax needs the name written in the code. `getattr` lets the name come from data: a config file, user input, a dispatch table, or a loop.

---

## 3. When should I use it?

Use it for dynamic access (plug-ins, serializers, command handlers) and for safe reads with a default. Use plain dots whenever the name is fixed.

---

## 4. How does it work?

### What it does

`getattr(obj, "x")` is the same as `obj.x`, including properties, inherited values and `__getattr__`.

### With a default

The default is returned **only** if `AttributeError` is raised during lookup.

### Dispatch by name

```python
class Calculator:
    def add(self, a, b): return a + b
    def sub(self, a, b): return a - b

calc = Calculator()
for op in ("add", "sub", "mul"):
    fn = getattr(calc, op, None)
    print(op, fn(5, 3) if fn else "unknown operation")
```

```text
add 8
sub 2
mul unknown operation
```

### Works on modules and classes

```python
import math
print(getattr(math, "sqrt")(16), getattr(int, "__name__"))
```

```text
4.0 int
```

---

## 5. Syntax and rules

```python
getattr(obj, name)              # raises AttributeError if missing
getattr(obj, name, default)     # returns default if missing
```

---

## 6. Parameters and return values

- `obj`: any object, class or module.
- `name`: a **string**.
- `default` (optional): value returned if the attribute does not exist.
- Returns: the attribute value (a method becomes a bound method).

---

## 7. My practical examples

### Example 1: Missing attribute error

```python
getattr(u, "email")
```

```text
AttributeError: 'User' object has no attribute 'email'
```

### Example 2: Method by name

```python
s = "hello"
print(getattr(s, "upper")(), getattr(s, "nothing", None))
```

```text
HELLO None
```

### Example 3: Config-driven field access

```python
fields = ["name", "age"]
print([getattr(u, f, "-") for f in fields])
```

```text
['Asha', '-']
```

### Example 4: Practice

Write `get_path(obj, "a.b.c")` that follows dotted names with `getattr`.

---

## 8. Common mistakes

### Mistake 1: Passing a non-string name.

`getattr(u, 5)` raises `TypeError: attribute name must be string`.

### Mistake 2: Hiding real errors with a default.

A property that raises `AttributeError` internally looks like "missing" and silently returns the default. Debug carefully.

### Mistake 3: Using it when the name is fixed.

`getattr(u, "name")` is just `u.name` with extra noise.

### Mistake 4: Calling the result without checking.

`getattr(obj, "x", None)()` raises `TypeError` if the default `None` is returned.

---

## 9. Edge cases

### 1. The default is evaluated eagerly.

`getattr(o, "x", expensive())` always runs `expensive()`. Use `try/except` if it is costly.

### 2. Other exceptions propagate.

Only `AttributeError` triggers the default. A `ValueError` raised in a property is passed on.

### 3. Triggers `__getattr__`.

If your class defines `__getattr__`, `getattr` will call it for missing names.

### 4. Name mangling is not applied.

`getattr(obj, "__x")` will not find `_Class__x`; you must use the mangled name.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| setattr() | Write by name |
| hasattr() | Check by name |
| delattr() | Delete by name |
| Attribute Lookup | Same rules as dot |
| Dynamic Attributes | Runtime names |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read attributes dynamically with a default.
- [ ] I can build a dispatch with `getattr`.
