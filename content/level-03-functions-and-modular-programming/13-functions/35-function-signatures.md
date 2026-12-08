---
title: "Function Signatures"
type: python-concept
level: 3
topic: 13
tags: [function-signatures]
---

## 1. What is it?

**A function signature describes its parameters (names, kinds, defaults) and, optionally, its annotations and return type.**

```python
import inspect

def connect(host, port=80, *, secure=False) -> bool:
    ...

print(inspect.signature(connect))
```

Output:

```text
(host, port=80, *, secure=False) -> bool
```

---

## 2. Why does it exist?

Knowing a signature tells you how to call a function correctly, and tools use it to validate calls and generate documentation.

---

## 3. When should I use it?

Read signatures in `help()` and docs. Inspect them in code when building decorators, frameworks or validators.

---

## 4. How does it work?

### Reading signatures

| Part | Meaning |
|---|---|
| `a` | normal parameter |
| `b=2` | has a default |
| `*args` | extra positionals |
| `*` | keyword-only follow |
| `/` | positional-only before |
| `**kw` | extra keywords |
| `-> T` | return annotation |

```python
help(sorted)          # sorted(iterable, /, *, key=None, reverse=False)
```

### Programmatic access

```python
sig = inspect.signature(connect)
print(sig.parameters["port"].default)       # 80
print(sig.return_annotation)                # <class 'bool'>
```

### Compatibility

Changing a signature can break callers: adding a required parameter, renaming parameters, changing order.

---

## 5. Syntax and rules

```text
(a, b=1, /, c=2, *args, d, e=3, **kw) -> ReturnType
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Print a signature

```python
print(inspect.signature(print))
```

### Example 2: Parameters list

```python
print(list(inspect.signature(connect).parameters))
```

### Example 3: Bind arguments

```python
sig = inspect.signature(connect)
bound = sig.bind("x.com", secure=True)
bound.apply_defaults()
print(bound.arguments)
```

### Example 4: Practice

Write a function that checks whether a call would be valid using `sig.bind`.

---

## 8. Common mistakes

### Mistake 1: Ignoring `/` and `*` markers.

### Mistake 2: Changing signatures carelessly.

### Mistake 3: Assuming built-ins always have a signature.

---

## 9. Edge cases

### 1. Some C built-ins have no signature (`ValueError`).

### 2. `bind` raises `TypeError` for invalid calls.

### 3. Signatures can be overridden with `__signature__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| inspect.signature() | Tool |
| Function Annotations | Types in signatures |
| Parameter Ordering | Rules |
| Positional-Only / Keyword-Only | Markers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read signatures.
- [ ] I can inspect them with `inspect`.
