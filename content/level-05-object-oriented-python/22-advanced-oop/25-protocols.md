---
title: "Protocols"
type: python-concept
level: 5
topic: 22
tags: [protocols]
---

## 1. What is it?

**A `Protocol` (from `typing`) describes an interface by its **shape**: any class with the right methods counts, with no inheritance needed. This is called structural typing, or "static duck typing".**

```python
from typing import Protocol

class SupportsClose(Protocol):
    def close(self) -> None: ...

class File:
    def close(self) -> None: print("file closed")

def shutdown(resource: SupportsClose) -> None:
    resource.close()

shutdown(File())
```

```text
file closed
```

---

## 2. Why does it exist?

Normal interfaces force classes to inherit from them. Protocols let you describe what a function needs while keeping classes independent, even classes you did not write.

---

## 3. When should I use it?

Use protocols for type hints at library boundaries and to describe "anything with these methods". Use ABCs when you want runtime errors for missing methods or shared code.

---

## 4. How does it work?

### Static vs runtime

Protocols are checked by **type checkers** (mypy, pyright). At runtime they are ordinary classes, so nothing is enforced unless you opt in.

### `@runtime_checkable`

Allows `isinstance` checks. It checks only that the **names exist**, not the signatures.

```python
from typing import runtime_checkable

@runtime_checkable
class Drawable(Protocol):
    def draw(self) -> str: ...

class Circle:
    def draw(self) -> str: return "circle"
class Blob: pass

print(isinstance(Circle(), Drawable), isinstance(Blob(), Drawable))
```

```text
True False
```

### Protocols with attributes

```python
class HasName(Protocol):
    name: str

class Person:
    def __init__(self): self.name = "Asha"

def greet(x: HasName) -> str:
    return f"Hello {x.name}"

print(greet(Person()))
```

```text
Hello Asha
```

### Explicit subclassing

A class can also inherit a protocol to inherit its default methods.

---

## 5. Syntax and rules

```python
from typing import Protocol, runtime_checkable

class P(Protocol):
    def method(self, x: int) -> str: ...

@runtime_checkable
class Q(Protocol):
    def method(self) -> None: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Several implementations, no common base

```python
class Duck:
    def speak(self) -> str: return "quack"
class Robot:
    def speak(self) -> str: return "beep"

class Speaker(Protocol):
    def speak(self) -> str: ...

def talk(s: Speaker) -> str: return s.speak()
print(talk(Duck()), talk(Robot()))
```

```text
quack beep
```

### Example 2: Protocol is not enforced at runtime

```python
class Rock: pass
try:
    talk(Rock())
except AttributeError as e:
    print("fails only when called:", e)
```

```text
fails only when called: 'Rock' object has no attribute 'speak'
```

### Example 3: issubclass with data protocols

```python
@runtime_checkable
class HasX(Protocol):
    x: int
issubclass(int, HasX)
```

```text
TypeError: Protocols with non-method members don't support issubclass()
```

### Example 4: Practice

Write a `SupportsArea` protocol and a function that sums areas of anything that has `area()`.

---

## 8. Common mistakes

### Mistake 1: Expecting runtime errors.

Without a type checker or `@runtime_checkable`, a protocol check never runs. A wrong object fails later with `AttributeError`.

### Mistake 2: Trusting `isinstance` for signatures.

A runtime-checkable protocol only checks that the method names exist. Wrong parameters still pass.

### Mistake 3: Creating a protocol instance.

`SupportsClose()` raises `TypeError: Protocols cannot be instantiated`.

### Mistake 4: Using a protocol where an ABC is needed.

If you want shared code or enforcement at object creation, use an ABC.

---

## 9. Edge cases

### 1. Data protocols and `issubclass`.

`issubclass` does not work with protocols that have non-method members.

### 2. Generic protocols.

`Protocol[T]` can be generic, for example `SupportsAbs[T]` in `typing`.

### 3. Built-in protocols.

`typing.SupportsInt`, `SupportsFloat`, `Iterable` etc. are protocol-style ABCs.

### 4. Performance of `isinstance`.

Runtime protocol checks are slower than normal `isinstance`; avoid them in hot loops.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Interfaces | Contracts |
| Abstract Classes | Nominal contracts |
| Type Hinting | Where protocols are used |
| Polymorphism | Duck typing |
| abc Module | Alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and use a Protocol in a type hint.
- [ ] I can explain the limits of runtime checks.
