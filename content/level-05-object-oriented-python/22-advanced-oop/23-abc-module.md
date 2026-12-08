---
title: "abc Module"
type: python-concept
level: 5
topic: 22
tags: [abc-module]
---

## 1. What is it?

**The `abc` module (Abstract Base Classes) provides `ABC`, `ABCMeta`, `abstractmethod` and tools for registering virtual subclasses.**

```python
from abc import ABC, abstractmethod

class Greeter(ABC):
    @abstractmethod
    def greet(self): ...

print(Greeter.__mro__[1].__name__, type(Greeter).__name__)
```

```text
ABC ABCMeta
```

---

## 2. Why does it exist?

It gives Python an official way to define and check interfaces, and it powers the checks used by `collections.abc`.

---

## 3. When should I use it?

Use it when you want errors for missing methods, when you want `isinstance` to work with a capability, or when you need to register a class you cannot modify.

---

## 4. How does it work?

### The pieces

| Name | Purpose |
|---|---|
| `ABC` | helper base class (uses `ABCMeta`) |
| `ABCMeta` | the metaclass that does the checking |
| `@abstractmethod` | marks a method as required |
| `register(cls)` | declares a **virtual subclass** |
| `__subclasshook__` | lets an ABC decide membership by its own rule |

### Virtual subclasses

```python
from abc import ABC

class Drawable(ABC): pass

class Sprite:
    pass

Drawable.register(Sprite)
print(issubclass(Sprite, Drawable), isinstance(Sprite(), Drawable))
```

```text
True True
```

### `__subclasshook__`

```python
class HasLength(ABC):
    @classmethod
    def __subclasshook__(cls, C):
        if cls is HasLength:
            return hasattr(C, "__len__") or NotImplemented
        return NotImplemented

print(isinstance([1], HasLength), isinstance(5, HasLength))
```

```text
True False
```

### `collections.abc`

```python
from collections.abc import Iterable, Sized, Mapping
print(isinstance("abc", Iterable), isinstance({}, Mapping), isinstance(5, Sized))
```

```text
True True False
```

---

## 5. Syntax and rules

```python
from abc import ABC, ABCMeta, abstractmethod

class Base(ABC): ...
class Base2(metaclass=ABCMeta): ...
Base.register(OtherClass)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Register as a decorator

```python
class Plugin(ABC): pass

@Plugin.register
class MyPlugin: pass

print(issubclass(MyPlugin, Plugin))
```

```text
True
```

### Example 2: Mixin methods from collections.abc

```python
from collections.abc import Sequence

class Countdown(Sequence):
    def __init__(self, n): self.n = n
    def __len__(self): return self.n
    def __getitem__(self, i):
        if not 0 <= i < self.n: raise IndexError(i)
        return self.n - i

c = Countdown(3)
print(list(c), 2 in c, c.index(1))
```

```text
[3, 2, 1] True 2
```

### Example 3: Not abstract: ABC without abstract methods

```python
class Marker(ABC): pass
print(type(Marker()).__name__)
```

```text
Marker
```

### Example 4: Practice

Create an ABC `Closeable` with `__subclasshook__` that recognises any class with a `close` method.

---

## 8. Common mistakes

### Mistake 1: Expecting `register` to enforce methods.

Virtual subclasses are not checked. Registering a class that lacks the methods will pass `issubclass` but fail when called.

### Mistake 2: Inheriting from `ABC` and `object` order.

`ABC` already derives from `object`. List `ABC` or a base with `ABCMeta` first to avoid metaclass conflicts.

### Mistake 3: Metaclass conflicts.

If another base uses a different metaclass, mixing in `ABC` can raise `TypeError: metaclass conflict`.

### Mistake 4: Overusing ABCs.

Duck typing and `Protocol` often make code simpler than a deep ABC tree.

---

## 9. Edge cases

### 1. `Sequence` gives free methods.

Implementing just `__getitem__` and `__len__` gives `__contains__`, `index`, `count` and iteration.

### 2. Registered classes do not appear in `__mro__`.

They are recognised by `issubclass`, but their method resolution is unchanged.

### 3. ABC caches results.

`issubclass` answers are cached for speed; changing a class later may not update the result.

### 4. `isinstance` with ABCs is slower.

It runs extra checks, so avoid it in tight loops.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Abstract Classes | Basics |
| Abstract Methods | Decorator |
| Interfaces | Contracts |
| Protocols | Structural alternative |
| isinstance() | Checking |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `ABC`, `abstractmethod` and `register`.
- [ ] I can use `collections.abc` mixin methods.
