---
title: "Parameter Ordering"
type: python-concept
level: 3
topic: 13
tags: [parameter-ordering]
---

## 1. What is it?

**Parameter ordering is the required order of different kinds of parameters in a `def` line.**

```python
def f(pos_only, /, normal, default=1, *args, kw_only, kw_default=2, **kwargs):
    ...
```

---

## 2. Why does it exist?

Python must know unambiguously which argument belongs to which parameter, so the order is fixed.

---

## 3. When should I use it?

Follow this order whenever you combine several kinds of parameters.

---

## 4. How does it work?

### The order

1. Positional-only parameters, then `/`
2. Normal parameters (positional or keyword)
3. Parameters with defaults
4. `*args` (or bare `*`)
5. Keyword-only parameters (with or without defaults)
6. `**kwargs`

```python
def demo(a, b=2, *args, c, d=4, **kwargs):
    return a, b, args, c, d, kwargs

print(demo(1, 2, 3, 4, c=5, e=6))
```

Output:

```text
(1, 2, (3, 4), 5, 4, {'e': 6})
```

### Rules

- A parameter without a default cannot follow one with a default (except keyword-only).
- Only one `*args` and one `**kwargs`.
- `**kwargs` must be last.

### In calls

Positional arguments first, then keyword arguments; `*iterable` and `**mapping` can be mixed carefully.

---

## 5. Syntax and rules

```text
def f(a, /, b, c=1, *args, d, e=2, **kw):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Valid

```python
def f(a, b=1, *args, c, **kw):
    return a, b, args, c, kw
print(f(1, c=2))
```

### Example 2: Invalid (try it)

```python
# def bad(a=1, b):      # SyntaxError
#     pass
```

### Example 3: Inspect kinds

```python
import inspect
for n, p in inspect.signature(f).parameters.items():
    print(n, p.kind)
```

### Example 4: Practice

Write one function that uses all six kinds of parameters and call it.

---

## 8. Common mistakes

### Mistake 1: Non-default after default.

### Mistake 2: Anything after `**kwargs`.

### Mistake 3: Mixing up `/` and `*` positions.

---

## 9. Edge cases

### 1. Keyword-only parameters may have no default even after defaults.

### 2. Each of `/`, `*` may appear only once.

### 3. `inspect` shows each parameter's kind.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positional-Only Parameters | Before `/` |
| Keyword-Only Parameters | After `*` |
| *args / **kwargs | Collectors |
| inspect.signature() | See kinds |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can order parameters correctly.
- [ ] I can inspect parameter kinds.
