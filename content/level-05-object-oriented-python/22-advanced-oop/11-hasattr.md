---
title: "hasattr()"
type: python-function
level: 5
topic: 22
tags: [hasattr]
---

## 1. What is it?

**`hasattr(obj, "name")` returns `True` if the attribute exists (is readable) and `False` otherwise.**

```python
class User:
    def __init__(self): self.name = "Asha"

u = User()
print(hasattr(u, "name"), hasattr(u, "email"), hasattr(u, "__init__"))
```

```text
True False True
```

---

## 2. Why does it exist?

It supports the "look before you leap" style: check what an object supports before using it, which is helpful with duck typing and optional features.

---

## 3. When should I use it?

Use it for optional features and plug-ins. In many cases `try/except AttributeError` or `getattr(obj, name, default)` is simpler and avoids doing the lookup twice.

---

## 4. How does it work?

### What it really does

`hasattr` calls `getattr` and returns `False` only if `AttributeError` is raised. That means:

- it **runs properties** (and any side effects),
- it finds inherited attributes and methods,
- other exceptions are **not** swallowed.

```python
class Noisy:
    @property
    def value(self):
        print("property ran")
        return 1

print(hasattr(Noisy(), "value"))
```

```text
property ran
True
```

### EAFP vs LBYL

```python
def length(obj):
    if hasattr(obj, "__len__"):
        return len(obj)
    return None

def length2(obj):
    try:
        return len(obj)
    except TypeError:
        return None

print(length([1, 2]), length(5), length2([1, 2]), length2(5))
```

```text
2 None 2 None
```

Python style often prefers the `try/except` form ("easier to ask forgiveness").

---

## 5. Syntax and rules

```python
hasattr(obj, "name")        # True / False
```

---

## 6. Parameters and return values

- `obj`: any object.
- `name`: string.
- Returns a boolean.

---

## 7. My practical examples

### Example 1: Check a method

```python
for thing in ("text", [1], 5):
    print(type(thing).__name__, hasattr(thing, "append"), hasattr(thing, "upper"))
```

```text
str False True
list True False
int False False
```

### Example 2: Property that errors

```python
class Broken:
    @property
    def x(self): raise ValueError("boom")

try:
    hasattr(Broken(), "x")
except ValueError as e:
    print("ValueError passed through:", e)
```

```text
ValueError passed through: boom
```

### Example 3: Instance vs class

```python
class C:
    shared = 1
print(hasattr(C(), "shared"), "shared" in vars(C()))
```

```text
True False
```

### Example 4: Practice

Write `describe(obj)` that uses `hasattr` to report whether an object is iterable, sized and callable.

---

## 8. Common mistakes

### Mistake 1: Assuming it never runs code.

A property or `__getattr__` may run and cause side effects or slowness when you only wanted to check existence.

### Mistake 2: Checking and then using in two steps.

Between `hasattr` and `getattr` another thread could change things. Use `getattr(obj, name, None)` once.

### Mistake 3: Using it for type checks.

`hasattr(x, "append")` is true for lists and also for many other objects. Ask whether you need the capability, not the type.

### Mistake 4: Expecting it to catch every error.

Only `AttributeError` is turned into `False`. A `ValueError` inside a property propagates.

---

## 9. Edge cases

### 1. Special names always exist.

`hasattr(x, "__class__")` is always true.

### 2. Mangled names.

`hasattr(obj, "__x")` does not match `_Class__x`.

### 3. Class vs instance dict.

`hasattr` sees inherited names that are not in `vars(obj)`.

### 4. Return value of `__getattr__`.

If `__getattr__` returns something for every name, `hasattr` will be `True` for everything.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| getattr() | Read with default |
| setattr() | Write |
| delattr() | Delete |
| Duck typing | Capability checks |
| Exception Handling | EAFP style |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `hasattr` with an understanding of its side effects.
- [ ] I can compare LBYL and EAFP styles.
