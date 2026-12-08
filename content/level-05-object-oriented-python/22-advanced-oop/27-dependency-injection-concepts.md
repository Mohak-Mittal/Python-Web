---
title: "Dependency Injection Concepts"
type: python-concept
level: 5
topic: 22
tags: [dependency-injection-concepts]
---

## 1. What is it?

**Dependency injection (DI) means giving an object the things it needs (its dependencies) from the outside, instead of having it create them itself.**

```python
class EmailSender:
    def send(self, to, msg): return f"email to {to}: {msg}"

class Signup:
    def __init__(self, sender):          # dependency passed in
        self.sender = sender
    def register(self, user):
        return self.sender.send(user, "Welcome!")

print(Signup(EmailSender()).register("asha"))
```

```text
email to asha: Welcome!
```

---

## 2. Why does it exist?

When a class builds its own dependencies (`self.sender = EmailSender()`), it is stuck with them. With DI you can swap a real sender for a fake one in tests and change behaviour without editing the class.

---

## 3. When should I use it?

Use it whenever a class talks to something external or changeable: databases, network, clocks, random numbers, file systems.

---

## 4. How does it work?

### Three common styles

| Style | Example |
|---|---|
| Constructor injection | `Signup(sender)` (most common) |
| Setter injection | `obj.sender = sender` |
| Parameter injection | `register(user, sender)` |

### Testing with a fake

```python
class FakeSender:
    def __init__(self): self.sent = []
    def send(self, to, msg):
        self.sent.append((to, msg))
        return "ok"

fake = FakeSender()
Signup(fake).register("ravi")
print(fake.sent)
```

```text
[('ravi', 'Welcome!')]
```

### Default dependency

```python
class Report:
    def __init__(self, clock=None):
        import time
        self.clock = clock or time.time
    def stamp(self): return self.clock()

print(Report(clock=lambda: 123).stamp())
```

```text
123
```

### Interfaces help

DI works best with an agreed interface (ABC or Protocol), so any object with `send()` fits.

---

## 5. Syntax and rules

```python
class Service:
    def __init__(self, dependency):
        self.dependency = dependency

service = Service(RealDependency())
test_service = Service(FakeDependency())
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Without DI (hard to test)

```python
import random
class Dice:
    def roll(self): return random.randint(1, 6)
print(1 <= Dice().roll() <= 6)
```

```text
True
```

### Example 2: With DI (predictable)

```python
class Dice2:
    def __init__(self, rng=random.randint):
        self.rng = rng
    def roll(self): return self.rng(1, 6)

print(Dice2(rng=lambda a, b: 4).roll())
```

```text
4
```

### Example 3: Choosing an implementation at the top

```python
class ConsoleLog:
    def log(self, m): print("LOG:", m)
class App:
    def __init__(self, logger): self.logger = logger
    def run(self): self.logger.log("started")

App(ConsoleLog()).run()
```

```text
LOG: started
```

### Example 4: Practice

Make a `Greeter` that gets its output function (like `print`) injected, then test it by capturing messages in a list.

---

## 8. Common mistakes

### Mistake 1: Creating dependencies inside the class.

`self.db = Database()` hides the dependency and makes tests slow or impossible. Accept it as a parameter.

### Mistake 2: Passing too many dependencies.

A constructor with ten arguments signals that the class does too much. Split it.

### Mistake 3: Using global singletons instead.

Global objects look easy but hide which code uses them. Inject them explicitly.

### Mistake 4: Over-engineering with a DI framework.

In Python, simple constructor arguments are usually enough.

---

## 9. Edge cases

### 1. Default arguments are evaluated once.

Do not use `dep=Database()` as a default value; use `None` and create it inside.

### 2. Injecting classes versus instances.

Sometimes you inject a factory (a class or function) so the target can create fresh objects when needed.

### 3. Circular dependencies.

If A needs B and B needs A, inject one of them later or redesign.

### 4. `unittest.mock` as injection.

Mocks work as injected fakes, and `patch` can replace names without injection, but explicit injection is clearer.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Interfaces | What is injected |
| Composition | Holding dependencies |
| SOLID Principles | Dependency inversion |
| Association | Link between objects |
| Testing | Fakes and mocks |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can inject dependencies and replace them in tests.
- [ ] I can avoid the mutable/instance default trap.
