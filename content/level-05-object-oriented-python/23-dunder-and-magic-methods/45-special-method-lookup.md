---
title: "Special Method Lookup"
type: python-concept
level: 5
topic: 23
tags: [special-method-lookup]
---

## 1. What is it?

**Special method lookup is the rule that Python finds dunder methods on an object's **type** (class), not on the object itself, when the syntax triggers them.**

```python
class A:
    def __len__(self): return 3

a = A()
a.__len__ = lambda: 99        # stored on the instance
print(len(a))                 # uses the class method
print(a.__len__())            # explicit call uses the instance one
```

```text
3
99
```

---

## 2. Why does it exist?

It makes built-ins fast and predictable (no search through instance dictionaries) and guarantees that all instances of a class behave the same for operators.

---

## 3. When should I use it?

Remember it when monkey-patching or testing: to change what `len(obj)` or `obj + 1` does, patch the **class**, not one instance.

---

## 4. How does it work?

### Two kinds of access

| Style | Looks at |
|---|---|
| `len(obj)`, `obj + 1`, `for x in obj` (implicit) | `type(obj)` only |
| `obj.__len__()`, `getattr(obj, "__len__")` (explicit) | normal attribute lookup |

### Bypasses `__getattr__` and `__getattribute__` too

```python
class Proxy:
    def __init__(self, target): self._t = target
    def __getattr__(self, name): return getattr(self._t, name)

p = Proxy([1, 2, 3])
print(callable(p.append), p.append.__name__)     # forwarded
```

```text
True append
```

```python
len(p)
```

```text
TypeError: object of type 'Proxy' has no len()
```

Implicit `len(p)` does not use `__getattr__`. The proxy must define `__len__` itself.

### Patching the class works

```python
class B: pass
B.__len__ = lambda self: 7
print(len(B()))
```

```text
7
```

### Why

CPython stores special methods in fixed C slots on the type (like `tp_as_sequence`). `len()` calls the slot directly.

---

## 5. Syntax and rules

```python
type(obj).__len__(obj)       # what len(obj) effectively does
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Instance assignment ignored

```python
class C: pass
c = C()
c.__len__ = lambda: 5
len(c)
```

```text
TypeError: object of type 'C' has no len()
```

### Example 2: Forwarding special methods explicitly

```python
class ListProxy:
    def __init__(self, t): self._t = t
    def __len__(self): return len(self._t)
    def __getitem__(self, i): return self._t[i]
    def __getattr__(self, n): return getattr(self._t, n)

lp = ListProxy([10, 20])
print(len(lp), lp[1], lp.count(10))
```

```text
2 20 1
```

### Example 3: Class patch is seen by existing objects

```python
class D: pass
d = D()
D.__bool__ = lambda self: False
print(bool(d))
```

```text
False
```

### Example 4: Practice

Create a wrapper that forwards `__len__`, `__iter__` and `__contains__` to an inner list and test with `for` and `in`.

---

## 8. Common mistakes

### Mistake 1: Patching an instance and expecting syntax to change.

`obj.__str__ = ...` does not affect `str(obj)`. Patch the class (or use a subclass).

### Mistake 2: Relying on `__getattr__` for proxies.

Special methods are not forwarded; define each needed dunder or use a metaclass/generator.

### Mistake 3: Testing with mocks and instance patches.

`mock.patch.object(obj, '__len__')` can silently do nothing. Use `MagicMock`, which sets them on its type.

### Mistake 4: Confusing explicit and implicit calls.

`obj.__len__()` can behave differently from `len(obj)`; use the built-in form.

---

## 9. Edge cases

### 1. Applies to almost all special methods.

Exceptions are mostly attribute hooks and a few like `__class__`.

### 2. Classes themselves use their metaclass.

`len(MyClass)` looks for `__len__` on the metaclass.

### 3. Descriptors still work.

Special methods are found via the type, and descriptor binding still applies to them.

### 4. Speed.

Slot-based lookup is faster than a Python-level attribute search.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Attribute Lookup | Normal lookup |
| Dunder Methods Overview | The list |
| __getattr__() | Not used here |
| Dynamic Methods | Patching |
| Python Data Model | Why |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain why instance patches do not change operators.
- [ ] I can write a proxy that forwards special methods.
