---
title: "Interfaces"
type: python-concept
level: 5
topic: 22
tags: [interfaces]
---

## 1. What is it?

**An interface is a promise about which methods an object offers, without saying how they work. Python has no `interface` keyword; interfaces are expressed with abstract base classes, protocols, or simply agreed method names.**

```python
from abc import ABC, abstractmethod

class Storage(ABC):                  # interface-like ABC
    @abstractmethod
    def save(self, key, value): ...
    @abstractmethod
    def load(self, key): ...

class MemoryStorage(Storage):
    def __init__(self): self.d = {}
    def save(self, key, value): self.d[key] = value
    def load(self, key): return self.d[key]

s = MemoryStorage()
s.save("a", 1)
print(s.load("a"))
```

```text
1
```

---

## 2. Why does it exist?

Code that depends on an interface (not a specific class) is easy to test and change: swap `MemoryStorage` for `FileStorage` and nothing else changes.

---

## 3. When should I use it?

Use interfaces at the boundaries of your program: storage, payment, notifications, plug-ins.

---

## 4. How does it work?

### Three ways in Python

| Style | Check | Needs inheritance? |
|---|---|---|
| Duck typing | at call time | no |
| ABC | at object creation | yes (or `register`) |
| `Protocol` | by type checkers | no |

### Interface via duck typing

```python
class Notifier:
    def send(self, msg): ...

class EmailNotifier:
    def send(self, msg): return f"email: {msg}"
class SmsNotifier:
    def send(self, msg): return f"sms: {msg}"

def alert(notifier, msg):
    return notifier.send(msg)

print(alert(EmailNotifier(), "hi"), alert(SmsNotifier(), "hi"))
```

```text
email: hi sms: hi
```

### Interface segregation

Prefer small interfaces (`Readable`, `Writable`) over one huge one. Classes then implement only what they need.

---

## 5. Syntax and rules

```python
class Interface(ABC):
    @abstractmethod
    def operation(self): ...

class Impl(Interface):
    def operation(self): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Swapping implementations

```python
class FileStorage(Storage):
    def save(self, key, value): print("write", key)
    def load(self, key): return "from file"

def run(store: Storage):
    store.save("x", 1)
    return store.load("x")

print(run(MemoryStorage()), run(FileStorage()))
```

```text
write x
1 from file
```

### Example 2: Interface violation

```python
class BadStorage(Storage):
    def save(self, key, value): pass
BadStorage()
```

```text
TypeError: Can't instantiate abstract class BadStorage without an implementation for abstract method 'load'
```

### Example 3: Small interfaces

```python
class Readable(ABC):
    @abstractmethod
    def read(self): ...
class Writable(ABC):
    @abstractmethod
    def write(self, data): ...

class Log(Readable, Writable):
    def __init__(self): self.lines = []
    def read(self): return self.lines
    def write(self, data): self.lines.append(data)

lg = Log(); lg.write("a")
print(lg.read())
```

```text
['a']
```

### Example 4: Practice

Define a `Shape` interface with `area()` and two implementations, then write a function that sums areas.

---

## 8. Common mistakes

### Mistake 1: Creating an interface with one implementation.

If only one class will ever exist, the interface adds noise. Add it when a second variant appears.

### Mistake 2: Making the interface too large.

A class forced to implement ten methods it does not need ends up with empty stubs. Split the interface.

### Mistake 3: Mixing implementation into the interface.

Heavy shared code belongs in a base class or helper; keep the interface a thin contract.

### Mistake 4: Assuming the type hint is enforced.

`store: Storage` is not checked at runtime. Use `isinstance` or a type checker.

---

## 9. Edge cases

### 1. Interfaces and multiple inheritance.

A class can implement many ABC interfaces at once without the usual state problems, because they hold no state.

### 2. Python's built-ins are interfaces.

`Iterable`, `Sized` and `Container` in `collections.abc` are interface ABCs.

### 3. Return type consistency.

An interface cannot force return types at runtime; document them or use type hints.

### 4. Registering third-party classes.

Use `Interface.register(Class)` when you cannot change the class.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Abstract Classes | Mechanism |
| Protocols | Structural interfaces |
| SOLID Principles | Interface segregation |
| Dependency Injection Concepts | Using interfaces |
| Polymorphism | Swappable objects |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and use an interface with an ABC.
- [ ] I can explain interface segregation.
