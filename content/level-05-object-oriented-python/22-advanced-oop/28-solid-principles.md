---
title: "SOLID Principles"
type: python-concept
level: 5
topic: 22
tags: [solid-principles]
---

## 1. What is it?

**SOLID is a set of five design guidelines that help keep object-oriented code easy to change: Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion.**

```python
class Report:
    def __init__(self, data): self.data = data
    def total(self): return sum(self.data)

class ReportPrinter:
    def print(self, report): return f"Total: {report.total()}"

print(ReportPrinter().print(Report([1, 2, 3])))
```

```text
Total: 6
```

Calculation lives in one class and printing in another: that is the **S**.

---

## 2. Why does it exist?

Programs change. SOLID keeps changes small and local, so adding a feature does not mean rewriting working code.

---

## 3. When should I use it?

Use them as guidelines when classes grow large, when a change breaks unrelated things, or when testing is painful. They are not strict laws; Python's simplicity often needs fewer classes than Java.

---

## 4. How does it work?

### S: Single Responsibility

A class should have **one reason to change**. (`Report` calculates, `ReportPrinter` formats.)

### O: Open/Closed

Open for extension, closed for modification: add new behaviour by adding classes, not by editing old code.

```python
class Discount:
    def apply(self, price): return price
class Student(Discount):
    def apply(self, price): return price * 0.9
class Senior(Discount):
    def apply(self, price): return price * 0.8

for d in (Discount(), Student(), Senior()):
    print(type(d).__name__, d.apply(100))
```

```text
Discount 100
Student 90.0
Senior 80.0
```

Adding `Veteran` needs no change to existing classes.

### L: Liskov Substitution

A subclass must work wherever the parent is expected, without surprises.

```python
class Bird:
    def move(self): return "moves"
class Sparrow(Bird):
    def move(self): return "flies"
class Penguin(Bird):
    def move(self): return "swims"       # still honours "move"

print([b.move() for b in (Sparrow(), Penguin())])
```

```text
['flies', 'swims']
```

A bad design would give `Bird` a `fly()` method and make `Penguin.fly()` raise an error.

### I: Interface Segregation

Many small interfaces beat one big one.

### D: Dependency Inversion

Depend on abstractions (an interface), not on concrete classes. Inject the concrete class from outside.

```python
class Notifier:
    def send(self, msg): raise NotImplementedError
class Email(Notifier):
    def send(self, msg): return "email:" + msg
class Alert:
    def __init__(self, notifier: Notifier): self.n = notifier
    def fire(self): return self.n.send("fire!")

print(Alert(Email()).fire())
```

```text
email:fire!
```

---

## 5. Syntax and rules

```text
S - one class, one job
O - extend with new classes
L - children keep the parent's promises
I - small, focused interfaces
D - depend on abstractions, inject details
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Open/closed with a registry

```python
handlers = {}
def handler(kind):
    def deco(fn):
        handlers[kind] = fn
        return fn
    return deco

@handler("csv")
def to_csv(rows): return ",".join(map(str, rows))
@handler("pipe")
def to_pipe(rows): return "|".join(map(str, rows))

print({k: f([1, 2]) for k, f in handlers.items()})
```

```text
{'csv': '1,2', 'pipe': '1|2'}
```

### Example 2: Liskov violation

```python
class Rectangle:
    def __init__(self, w, h): self.w, self.h = w, h
    def set_width(self, w): self.w = w
    def area(self): return self.w * self.h

class Square(Rectangle):
    def set_width(self, w): self.w = self.h = w    # surprises callers

r = Square(2, 2)
r.set_width(5)
print(r.area())    # a Rectangle user expects 5 * 2 = 10
```

```text
25
```

### Example 3: Dependency inversion in tests

```python
class FakeNotifier(Notifier):
    def send(self, msg): return "fake:" + msg
print(Alert(FakeNotifier()).fire())
```

```text
fake:fire!
```

### Example 4: Practice

Take a class that both calculates an invoice and prints it, and split it following S and D.

---

## 8. Common mistakes

### Mistake 1: Applying SOLID mechanically.

Splitting every tiny function into a class makes code bigger, not better. Apply the rules when there is real pain.

### Mistake 2: Confusing inheritance with substitutability.

A square "is a" rectangle in maths, but a mutable `Square` breaks code that expects independent width and height.

### Mistake 3: Huge "interface" classes.

A class with 20 abstract methods forces implementers to write many empty ones. Split it.

### Mistake 4: Depending on concrete classes everywhere.

`self.db = PostgresDb()` blocks testing and swapping. Pass an abstraction in.

---

## 9. Edge cases

### 1. Duck typing reduces boilerplate.

Python often does O/D without formal interfaces, because any object with the right method works.

### 2. Functions can follow SOLID too.

A function with one job, injected callbacks and small signatures follows the same ideas.

### 3. Principles can conflict.

More abstraction helps D and O but can hurt readability. Balance them.

### 4. Not the only guidelines.

DRY, KISS and YAGNI are other popular ideas that also affect design decisions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Composition over Inheritance | Design choice |
| Interfaces | Segregation |
| Dependency Injection Concepts | Inversion |
| Abstract Classes | Tools |
| Polymorphism | Substitution |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain each SOLID principle with an example.
- [ ] I can spot a violation in a class design.
