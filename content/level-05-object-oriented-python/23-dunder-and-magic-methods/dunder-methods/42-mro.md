---
title: "__mro__"
type: python-concept
level: 5
topic: 23
tags: [mro]
---

## 1. What is it?

**`__mro__` is the attribute on every class that holds the tuple of classes Python searches, in order, when looking up methods and attributes.**

```python
class A: pass
class B(A): pass
class C(B): pass

print([k.__name__ for k in C.__mro__])
```

```text
['C', 'B', 'A', 'object']
```

---

## 2. Why does it exist?

Seeing the exact search order explains which method wins, why `super()` calls what it calls, and how multiple inheritance resolves.

---

## 3. When should I use it?

Print `__mro__` when debugging inheritance or adding mixins. Use `Class.mro()` or `inspect.getmro(Class)` for the same list.

---

## 4. How does it work?

### Properties

- It belongs to the **class**, not instances (`type(obj).__mro__`).
- It is a read-only tuple, computed with C3 linearization when the class is created.
- The class itself is first and `object` is last.

### Diamond

```python
class Base: pass
class Left(Base): pass
class Right(Base): pass
class Bottom(Left, Right): pass
print([k.__name__ for k in Bottom.__mro__])
```

```text
['Bottom', 'Left', 'Right', 'Base', 'object']
```

### Finding where a name comes from

```python
def owner(cls, name):
    return next((k.__name__ for k in cls.__mro__ if name in vars(k)), None)

class P:
    def hello(self): pass
class Q(P): pass
print(owner(Q, "hello"), owner(Q, "__init__"))
```

```text
P object
```

### Instances cannot read it

```python
print(hasattr(Q(), "__mro__"), hasattr(Q, "__mro__"))
```

```text
False True
```

---

## 5. Syntax and rules

```python
Cls.__mro__              # tuple
Cls.mro()                # list
type(obj).__mro__        # via an instance
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Built-in types

```python
print([k.__name__ for k in bool.__mro__])
```

```text
['bool', 'int', 'object']
```

### Example 2: Mixin position

```python
class LogMixin: pass
class Service: pass
class App(LogMixin, Service): pass
print([k.__name__ for k in App.__mro__])
```

```text
['App', 'LogMixin', 'Service', 'object']
```

### Example 3: Cannot assign

```python
App.__mro__ = ()
```

```text
AttributeError: attribute '__mro__' of 'type' objects is not writable
```

### Example 4: Practice

Write `explain(cls)` that prints each class in the MRO with the attributes it defines.

---

## 8. Common mistakes

### Mistake 1: Reading it on an instance.

`obj.__mro__` raises `AttributeError`; use `type(obj).__mro__`.

### Mistake 2: Trying to change it.

It is read-only. Change the base classes instead.

### Mistake 3: Confusing with `__bases__`.

`__bases__` holds only direct parents. `__mro__` shows the whole search path.

### Mistake 4: Assuming left-to-right depth-first.

The C3 rule may place a shared base later than a naive walk would.

---

## 9. Edge cases

### 1. Metaclasses can override `mro()`.

The tuple is built from the result.

### 2. Virtual subclasses are not listed.

ABC-registered classes pass `issubclass` but do not appear here.

### 3. Generic aliases.

`class A(Generic[T])` places `Generic` in the MRO.

### 4. Cached.

It is stored on the class; changing `__bases__` rebuilds it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Method Resolution Order | Theory |
| MRO | Tools |
| super() | Uses it |
| Multiple Inheritance | Needs it |
| __class__ | Object to class |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and explain an MRO.
- [ ] I can locate the defining class of an attribute.
