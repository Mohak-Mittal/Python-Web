---
title: "Composition over Inheritance"
type: python-concept
level: 5
topic: 22
tags: [composition-over-inheritance]
---

## 1. What is it?

**"Composition over inheritance" is a design rule: build behaviour by combining small objects (has-a) instead of creating long inheritance trees (is-a).**

```python
class Engine:
    def start(self): return "engine on"

class Radio:
    def play(self): return "music"

class Car:
    def __init__(self):
        self.engine = Engine()
        self.radio = Radio()
    def start(self): return self.engine.start()

print(Car().start())
```

```text
engine on
```

---

## 2. Why does it exist?

Inheritance couples a child tightly to its parent: a change in the parent can break every child, and you can only inherit once in a straight line. Composition keeps parts independent and replaceable.

---

## 3. When should I use it?

Prefer composition when the relation is has-a, when behaviour must change at runtime, or when you would otherwise need many subclasses to cover combinations. Use inheritance for true is-a relationships with a stable parent.

---

## 4. How does it work?

### The combination explosion

With inheritance, a `Robot` that can walk/fly/swim in any mix needs 2³ subclasses. With composition you plug in behaviours.

```python
class Walk:
    def move(self): return "walks"
class Fly:
    def move(self): return "flies"

class Creature:
    def __init__(self, movement): self.movement = movement
    def go(self): return self.movement.move()

c = Creature(Walk())
print(c.go())
c.movement = Fly()          # change behaviour at runtime
print(c.go())
```

```text
walks
flies
```

### Replace inheritance for reuse

```python
# Bad: Stack IS-A list? Exposes insert, sort, etc.
class BadStack(list):
    def push(self, x): self.append(x)

# Good: Stack HAS-A list
class Stack:
    def __init__(self): self._items = []
    def push(self, x): self._items.append(x)
    def pop(self): return self._items.pop()

print(hasattr(BadStack(), "insert"), hasattr(Stack(), "insert"))
```

```text
True False
```

### When inheritance is right

Use it for real is-a relationships (an `Employee` is a `Person`) and for frameworks that expect you to subclass.

---

## 5. Syntax and rules

```python
class Outer:
    def __init__(self, part):
        self.part = part            # has-a (injected or created)
    def work(self):
        return self.part.do()       # delegate
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Strategy pattern

```python
class Shipping:
    def __init__(self, strategy): self.strategy = strategy
    def cost(self, kg): return self.strategy(kg)

standard = lambda kg: 5 + kg
express = lambda kg: 15 + 2 * kg

print(Shipping(standard).cost(3), Shipping(express).cost(3))
```

```text
8 21
```

### Example 2: Behaviour mix without subclasses

```python
class Logger:
    def log(self, m): return f"LOG {m}"
class Cache:
    def get(self, k): return f"cache:{k}"

class Service:
    def __init__(self, logger, cache): self.logger, self.cache = logger, cache
    def fetch(self, k): return self.logger.log(self.cache.get(k))

print(Service(Logger(), Cache()).fetch("a"))
```

```text
LOG cache:a
```

### Example 3: Delegating a few list methods

```python
class Playlist:
    def __init__(self): self._songs = []
    def add(self, s): self._songs.append(s)
    def __len__(self): return len(self._songs)
    def __iter__(self): return iter(self._songs)

p = Playlist(); p.add("A"); p.add("B")
print(len(p), list(p))
```

```text
2 ['A', 'B']
```

### Example 4: Practice

Redesign a deep `Animal -> Bird -> FlyingBird -> Eagle` hierarchy using movement and diet parts instead.

---

## 8. Common mistakes

### Mistake 1: Forcing inheritance for code reuse.

`class Stack(list)` gives callers `insert`, `sort` and more that can break your rules. Wrap a list instead.

### Mistake 2: Over-using composition.

Simple is-a cases (a `Dog` and `Animal`) are fine with inheritance. Do not create a delegate for everything.

### Mistake 3: Forgetting to delegate.

Callers cannot use the inner object's methods unless you forward them or expose the part.

### Mistake 4: Exposing the inner parts everywhere.

If callers write `car.engine.pistons[0].fire()`, encapsulation is lost. Provide methods on the outer class.

---

## 9. Edge cases

### 1. Delegation costs a call.

Each forwarded method is an extra function call; this is rarely noticeable but can add up in tight loops.

### 2. `__getattr__` forwarding.

It forwards named attributes but not special methods like `len()`; define those explicitly.

### 3. Dataclasses make composition easy.

A dataclass holding other objects gets `__init__` and `__repr__` for free.

### 4. Frameworks may require inheritance.

Some libraries expect you to subclass (for example `unittest.TestCase`); follow their design.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Composition | The mechanism |
| Inheritance | The alternative |
| Mixins | Middle ground |
| SOLID Principles | Related guidance |
| Dependency Injection Concepts | Supplying parts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can replace an is-a design with has-a composition.
- [ ] I can explain the strategy pattern with objects.
