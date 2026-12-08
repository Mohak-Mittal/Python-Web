---
title: "Python Data Model"
type: python-concept
level: 5
topic: 23
tags: [python-data-model]
---

## 1. What is it?

**The Python data model is the official description of how objects, types and special methods fit together. It defines the "protocols" that let your objects work with the language.**

```python
class Team:
    def __init__(self, names): self._names = list(names)
    def __len__(self): return len(self._names)
    def __getitem__(self, i): return self._names[i]

t = Team(["A", "B", "C"])
print(len(t), t[1], t[-1], list(t[:2]), "B" in t, list(reversed(t)))
```

```text
3 B C ['A', 'B'] True ['C', 'B', 'A']
```

Two methods gave `len`, indexing, slicing, `in`, iteration and `reversed`.

---

## 2. Why does it exist?

A shared set of protocols means any object can plug into loops, sorting, printing, `with` and so on. Learning them is learning how to write idiomatic, Pythonic classes.

---

## 3. When should I use it?

Read the data model when designing a class that should behave like a built-in type, or when you want to know why some syntax works.

---

## 4. How does it work?

### Core protocols

| Protocol | Methods | Gives you |
|---|---|---|
| Object basics | `__repr__`, `__str__`, `__hash__`, `__eq__`, `__bool__` | printing, sets, truthiness |
| Sequence | `__len__`, `__getitem__` | indexing, slicing, iteration, `in` |
| Iterator | `__iter__`, `__next__` | `for`, `list()`, unpacking |
| Callable | `__call__` | `obj()` |
| Context manager | `__enter__`, `__exit__` | `with` |
| Numeric | `__add__`, `__mul__`, ... | operators |
| Descriptor | `__get__`, `__set__` | properties, methods |
| Attribute access | `__getattr__`, `__setattr__` | dynamic attributes |

### Fallbacks

```python
class OnlyGetItem:
    def __getitem__(self, i):
        if i >= 3: raise IndexError
        return i * 10

print(list(OnlyGetItem()), 20 in OnlyGetItem())
```

```text
[0, 10, 20] True
```

Python falls back to `__getitem__` for iteration and `in` when `__iter__` and `__contains__` are missing.

### Truthiness chain

`bool(x)` uses `__bool__`, otherwise `__len__`, otherwise `True`.

```python
class Empty:
    def __len__(self): return 0
print(bool(Empty()), bool(object()))
```

```text
False True
```

---

## 5. Syntax and rules

```text
Syntax or built-in  ->  special method on type(obj)
len(x)              ->  type(x).__len__(x)
x[i]                ->  type(x).__getitem__(x, i)
for a in x          ->  iter(x) -> __iter__ / __getitem__
with x              ->  __enter__ / __exit__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A full small type

```python
class Temperature:
    def __init__(self, c): self.c = c
    def __repr__(self): return f"Temperature({self.c})"
    def __eq__(self, o): return self.c == o.c
    def __lt__(self, o): return self.c < o.c
    def __hash__(self): return hash(self.c)
    def __bool__(self): return self.c != 0

temps = [Temperature(30), Temperature(10), Temperature(20)]
print(sorted(temps), min(temps), bool(Temperature(0)), len({Temperature(1), Temperature(1)}))
```

```text
[Temperature(10), Temperature(20), Temperature(30)] Temperature(10) False 1
```

### Example 2: Callable object

```python
class Multiplier:
    def __init__(self, k): self.k = k
    def __call__(self, x): return x * self.k
double = Multiplier(2)
print(double(21), callable(double))
```

```text
42 True
```

### Example 3: Context manager

```python
class Timer:
    def __enter__(self): print("start"); return self
    def __exit__(self, *exc): print("stop")
with Timer():
    print("working")
```

```text
start
working
stop
```

### Example 4: Practice

Design a `Matrix` class and list which dunder methods it needs for `+`, `*`, `[i][j]`, `==` and printing.

---

## 8. Common mistakes

### Mistake 1: Implementing methods without the full protocol.

A `__getitem__` that does not raise `IndexError` at the end makes iteration loop forever.

### Mistake 2: Forgetting `__hash__` with `__eq__`.

Equal objects need equal hashes, and defining `__eq__` alone makes the class unhashable.

### Mistake 3: Ignoring `NotImplemented`.

Returning `False` for unknown types hides valid reflected operations.

### Mistake 4: Over-reading the docs.

You do not need all protocols; add the ones that match your type.

---

## 9. Edge cases

### 1. `__bool__` and `__len__` priority.

`__bool__` wins; if missing, `__len__` decides; otherwise the object is truthy.

### 2. Sequence fallback needs integers from 0.

The fallback iteration calls `__getitem__(0)`, `__getitem__(1)`, ... until `IndexError`.

### 3. The data model evolves.

Version 3.7 added module `__getattr__`, 3.10 added `__match_args__` for pattern matching.

### 4. Metaclass hooks.

Classes have their own protocol (`__call__` of the metaclass, `__init_subclass__`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dunder Methods Overview | The families |
| Special Method Lookup | How they are found |
| Magic Methods and Operator Overloading | Operators |
| Iterators and Iterables | Iteration protocol |
| Python Object Model | Foundation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe the main protocols and the syntax they power.
- [ ] I can build a small type that works with built-ins.
