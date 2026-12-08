---
title: "Composition"
type: python-concept
level: 5
topic: 21
tags: [composition]
---

## 1. What is it?

**Composition means building a class by putting other objects inside it: a "has-a" relationship. The inner objects cannot sensibly live without the outer one.**

```python
class Engine:
    def start(self):
        return "engine started"

class Car:
    def __init__(self):
        self.engine = Engine()        # Car owns its Engine

    def start(self):
        return self.engine.start()

print(Car().start())
```

```text
engine started
```

---

## 2. Why does it exist?

Inheritance ties a child tightly to its parent. Composition keeps classes separate: you can swap the inner object, test it alone and combine many small parts. Many designers say: **prefer composition over inheritance**.

---

## 3. When should I use it?

Use composition when one thing is made of other things (a `Car` has an `Engine`, an `Order` has `OrderLines`) and the parts' lifetimes follow the whole.

---

## 4. How does it work?

### Ownership

The outer object **creates** the inner object and normally destroys it with itself.

```python
class Room:
    def __init__(self, name):
        self.name = name

class House:
    def __init__(self):
        self.rooms = [Room("Kitchen"), Room("Bedroom")]

    def names(self):
        return [r.name for r in self.rooms]

print(House().names())
```

```text
['Kitchen', 'Bedroom']
```

### Delegation

The outer class exposes simple methods and forwards the work to the inner objects.

### Swapping parts

```python
class Petrol:
    def run(self): return "vroom"
class Electric:
    def run(self): return "hum"

class Vehicle:
    def __init__(self, motor): self.motor = motor
    def go(self): return self.motor.run()

print(Vehicle(Petrol()).go(), Vehicle(Electric()).go())
```

```text
vroom hum
```

---

## 5. Syntax and rules

```python
class Outer:
    def __init__(self):
        self.part = Inner()      # created inside: composition
    def work(self):
        return self.part.do()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Stack that has a list

```python
class Stack:
    def __init__(self):
        self._items = []
    def push(self, x): self._items.append(x)
    def pop(self): return self._items.pop()
    def __len__(self): return len(self._items)

s = Stack()
s.push(1); s.push(2)
print(s.pop(), len(s))
```

```text
2 1
```

### Example 2: Many parts

```python
class Wheel: pass
class Car:
    def __init__(self):
        self.wheels = [Wheel() for _ in range(4)]
print(len(Car().wheels))
```

```text
4
```

### Example 3: Delegating with __getattr__

```python
class Wrapper:
    def __init__(self, inner): self._inner = inner
    def __getattr__(self, name):
        return getattr(self._inner, name)

w = Wrapper([3, 1, 2])
w.sort()
print(w._inner)
```

```text
[1, 2, 3]
```

### Example 4: Practice

Model a `Computer` with `CPU`, `RAM` and `Disk` objects, and a `specs()` method that reports all three.

---

## 8. Common mistakes

### Mistake 1: Inheriting when the relation is has-a.

A `Car` that inherits from `Engine` is wrong: a car is not an engine. You inherit engine methods you never wanted and mix up two ideas.

### Mistake 2: Creating the part outside and also expecting ownership.

If the part is passed in, it can outlive the owner and be shared. That is aggregation, not composition.

### Mistake 3: Exposing the inner object freely.

Making callers reach into `car.engine.pistons[0]` breaks encapsulation. Add methods on the outer class.

### Mistake 4: Forgetting to delegate.

Callers cannot see the inner methods unless you forward them (or expose the part deliberately).

---

## 9. Edge cases

### 1. `__getattr__` delegation skips special methods.

Implicit calls such as `len(w)` or `w[0]` look at the class, not `__getattr__`, so they will not be forwarded. Define those methods explicitly.

### 2. Composition works with duck typing.

The inner part can be any object with the right methods. No shared base class is needed.

### 3. Deleting the owner deletes its parts.

If nothing else holds a reference, the inner objects are freed with the outer one.

### 4. Circular references.

If the part keeps a reference back to its owner, you create a cycle. Use `weakref` for the back reference if cleanup timing matters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Aggregation | Parts live independently |
| Association | Weakest relationship |
| Inheritance | Is-a |
| Composition over Inheritance | The principle |
| Dependency Injection Concepts | Passing parts in |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build a class from smaller objects.
- [ ] I can decide when composition beats inheritance.
