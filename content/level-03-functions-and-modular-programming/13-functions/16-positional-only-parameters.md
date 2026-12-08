---
title: "Positional-Only Parameters"
type: python-concept
level: 3
topic: 13
tags: [positional-only-parameters]
---

## 1. What is it?

**Positional-only parameters can be given only by position, never by name. They come before `/` in the definition (Python 3.8+).**

```python
def half(x, /):
    return x / 2

print(half(10))
# half(x=10)     # TypeError
```

---

## 2. Why does it exist?

It lets you rename parameters later without breaking callers, matches how built-ins like `len(obj)` work, and avoids name clashes with `**kwargs`.

---

## 3. When should I use it?

Use it when parameter names are unimportant (`abs(x)`, `len(obj)`) or when you want freedom to rename them.

---

## 4. How does it work?

```python
def f(a, b, /, c, *, d):
    return a, b, c, d

f(1, 2, 3, d=4)        # ok
f(1, 2, c=3, d=4)      # ok
# f(a=1, b=2, c=3, d=4)    # TypeError: a, b are positional-only
```

Sections: before `/` positional-only; between `/` and `*` either way; after `*` keyword-only.

### Name clash solved

```python
def make(name, /, **kwargs):
    return name, kwargs

print(make("x", name="other"))      # ('x', {'name': 'other'})
```

### Built-ins

```python
help(len)          # len(obj, /)
```

---

## 5. Syntax and rules

```text
def f(a, b, /, c):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
def power(base, exp, /):
    return base ** exp
print(power(2, 3))
```

### Example 2: Error

```python
try:
    power(base=2, exp=3)
except TypeError as e:
    print(e)
```

### Example 3: Combined

```python
def g(a, /, b, *, c):
    return a + b + c
print(g(1, 2, c=3), g(1, b=2, c=3))
```

### Example 4: Practice

Write `clamp(value, /, low=0, high=1)`.

---

## 8. Common mistakes

### Mistake 1: Using Python older than 3.8.

### Mistake 2: Passing positional-only values by name.

### Mistake 3: Putting `/` after a keyword-only marker.

---

## 9. Edge cases

### 1. Many built-ins are positional-only.

### 2. `/` must come before `*`.

### 3. Allows duplicate names in `**kwargs`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Keyword-Only Parameters | The mirror |
| Parameter Ordering | Full order |
| Function Signatures | Shows `/` |
| PEP 570 | Proposal |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write `/` signatures.
- [ ] I know when to use positional-only.
