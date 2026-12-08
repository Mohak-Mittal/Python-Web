---
title: "inspect.signature()"
type: python-function
level: 3
topic: 13
tags: [inspect-signature]
---

## 1. What is it?

**`inspect.signature()` returns a `Signature` object that describes the parameters and return annotation of a callable.**

```python
import inspect

def f(a, b=2, *args, c, **kw):
    pass

sig = inspect.signature(f)
for name, p in sig.parameters.items():
    print(name, p.kind.name, p.default)
```

---

## 2. Why does it exist?

It is the safe, standard way to examine parameters (instead of poking into `__code__`), and it works for functions, methods, classes and many built-ins.

---

## 3. When should I use it?

Use it when writing decorators, dependency injection, argument validators, CLI builders and documentation tools.

---

## 4. How does it work?

### Main parts

```python
sig = inspect.signature(f)
print(sig)                           # (a, b=2, *args, c, **kw)
print(list(sig.parameters))          # ['a', 'b', 'args', 'c', 'kw']
p = sig.parameters["b"]
print(p.name, p.default, p.annotation, p.kind)
print(sig.return_annotation)
```

### Parameter kinds

`POSITIONAL_ONLY`, `POSITIONAL_OR_KEYWORD`, `VAR_POSITIONAL`, `KEYWORD_ONLY`, `VAR_KEYWORD`.

### Empty markers

```python
print(p.default is inspect.Parameter.empty)      # no default?
```

### Binding

```python
bound = sig.bind(1, c=3)           # TypeError if call invalid
bound.apply_defaults()
print(bound.arguments)
```

### Modify

```python
new = sig.replace(return_annotation=int)
```

### Follow wrapped functions

`inspect.signature` follows `__wrapped__` set by `functools.wraps`.

---

## 5. Syntax and rules

```text
inspect.signature(callable, *, follow_wrapped=True)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Required parameters

```python
req = [n for n, p in sig.parameters.items()
       if p.default is p.empty and p.kind in (p.POSITIONAL_OR_KEYWORD, p.KEYWORD_ONLY)]
print(req)
```

### Example 2: Validate a call

```python
def can_call(func, *args, **kwargs):
    try:
        inspect.signature(func).bind(*args, **kwargs)
        return True
    except TypeError:
        return False
print(can_call(f, 1, c=3), can_call(f))
```

### Example 3: Defaults dictionary

```python
print({n: p.default for n, p in sig.parameters.items() if p.default is not p.empty})
```

### Example 4: Practice

Write a decorator that prints the parameter names of the function it wraps.

---

## 8. Common mistakes

### Mistake 1: Using `__code__` instead of `inspect`.

### Mistake 2: Forgetting `empty` when checking defaults.

### Mistake 3: Using `getfullargspec` (old).

---

## 9. Edge cases

### 1. `ValueError` for some built-ins.

### 2. Works on classes (signature of `__init__`).

### 3. `bind_partial` allows missing arguments.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Signatures | Concept |
| Function Introspection | Related tools |
| functools.wraps | Keeps wrapped info |
| Decorators | Common use |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `inspect.signature`.
- [ ] I can bind and validate calls.
