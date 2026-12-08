---
title: "Object Identity"
type: python-concept
level: 5
topic: 22
tags: [object-identity]
---

## 1. What is it?

**Object identity is the unique "who" of an object: the number returned by `id()`. The `is` operator checks whether two names refer to the exact same object.**

```python
a = [1, 2]
b = a
c = [1, 2]
print(a is b, a is c, a == c)
print(id(a) == id(b), id(a) == id(c))
```

```text
True False True
True False
```

---

## 2. Why does it exist?

Equal values can live in different objects. Identity answers "is this literally the same thing?", which matters for mutable objects, singletons like `None`, and debugging aliasing bugs.

---

## 3. When should I use it?

Use `is` for `None`, `True`, `False`, sentinels and singletons. Use `==` for values. Check `id()` only when debugging.

---

## 4. How does it work?

### `is` vs `==`

| Test | Question | Uses |
|---|---|---|
| `a is b` | same object? | identity |
| `a == b` | equal value? | `__eq__` |

### Small-value caching (CPython detail)

```python
x = 256
y = 256
print(x is y)
big1 = int("1000")
big2 = int("1000")
print(big1 == big2, big1 is big2)
```

```text
True
True False
```

CPython reuses small integers, so `is` may be `True` by accident for them. Do not rely on it.

### Sentinels

```python
MISSING = object()

def get(d, key, default=MISSING):
    if key in d:
        return d[key]
    if default is MISSING:
        raise KeyError(key)
    return default

print(get({"a": 1}, "a"), get({}, "b", None))
```

```text
1 None
```

A fresh `object()` is unique, so it cannot clash with real values (even `None`).

---

## 5. Syntax and rules

```python
a is b
a is not b
id(a)
```

`is` cannot be overloaded; it always compares identity.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: None check

```python
value = None
print(value is None, value == None)
```

```text
True True
```

### Example 2: Aliasing

```python
a = {"k": 1}
b = a
b["k"] = 2
print(a, a is b)
```

```text
{'k': 2} True
```

### Example 3: Copy has new identity

```python
import copy
c = copy.copy(a)
print(c == a, c is a)
```

```text
True False
```

### Example 4: Practice

Create two equal lists and one alias. Predict the results of `is` and `==` for all pairs, then run it.

---

## 8. Common mistakes

### Mistake 1: Using `is` to compare numbers or strings.

It sometimes works because of caching and then fails with larger values or runtime-built strings. Use `==`.

### Mistake 2: Using `== None`.

A class can define `__eq__` so that `obj == None` returns something strange. `is None` cannot be fooled.

### Mistake 3: Using `id()` as a stable key.

An id may be reused after the object is deleted. Use the object itself or a proper key.

### Mistake 4: Expecting a copy to keep identity.

A copy is a new object with a new id, even if its value is equal.

---

## 9. Edge cases

### 1. `SyntaxWarning` for `is` with literals.

Writing `x is 5` triggers a `SyntaxWarning` since Python 3.8, because comparing identity with a literal is almost always a bug. Python suggests `==` instead.

### 2. Interning.

Python may share identical short strings. Two variables assigned the same short literal may be the same object in one place and different objects in another, so never test strings with `is`.

### 3. NaN is not equal to itself.

`float('nan') == float('nan')` is `False`, but `nan is nan` can be `True` for the same object.

### 4. Containers use identity first.

`x in [x]` checks identity before equality, so even a NaN object is found in a list containing the same object.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Object Equality | Value comparison |
| Object References | Aliases |
| Python Object Model | Foundation |
| None | Singleton |
| copy module | New identities |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between `is` and `==` correctly.
- [ ] I can create a sentinel with `object()`.
