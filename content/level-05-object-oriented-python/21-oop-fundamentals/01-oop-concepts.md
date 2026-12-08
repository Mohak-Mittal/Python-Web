---
title: "OOP Concepts"
type: python-concept
level: 5
topic: 21
tags: [oop-concepts]
---

## 1. What is it?

**Object-Oriented Programming (OOP) is a way of organising a program around *objects*: small units that bundle data (attributes) together with the actions that work on that data (methods).**

Instead of keeping a bank balance in one variable and writing separate functions that change it, you create one `BankAccount` object that *owns* its balance and knows how to deposit and withdraw.

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

acct = BankAccount("Asha", 100)
acct.deposit(50)
print(acct.owner, acct.balance)
```

```text
Asha 150
```

Python is a **multi-paradigm** language: you can write procedural code, functional code or object-oriented code, and mix them. OOP is a tool, not a rule.

---

## 2. Why does it exist?

Programs grow. When you have 5 variables and 10 functions, it is easy to keep track of them. When you have 500 variables and 800 functions, you lose track of *which function is allowed to change which data*.

OOP solves this by **grouping related data and behaviour** and by giving you clear boundaries:

- **Organisation:** everything about a "Student" lives in one place.
- **Reuse:** a new class can start from an existing class instead of copying code.
- **Modelling:** real-world things (users, orders, cars) map naturally to classes.
- **Maintenance:** you can change how a class works inside without breaking the code that uses it.

---

## 3. When should I use it?

OOP is a good fit when:

- You have **things with state and behaviour** (a game character with health and an `attack()` method).
- You need **many similar objects** (1000 users, each with their own data).
- You want to **hide complexity** behind a simple interface (`file.read()` hides disk details).
- You are building **frameworks or libraries** that other people extend.

OOP is *not* needed for a 10-line script that reads a file and prints a total. A plain function is simpler and clearer there.

---

## 4. How does it work?

### The four classic pillars

| Pillar | Plain-English meaning | Python tool |
|---|---|---|
| **Encapsulation** | Keep data and the code that uses it together; protect the inside | attributes, `_name` convention, properties |
| **Abstraction** | Show only what is needed, hide the details | methods, abstract base classes |
| **Inheritance** | A new class reuses and extends an old class | `class Child(Parent):` |
| **Polymorphism** | Different objects respond to the same call in their own way | method overriding, duck typing |

### The vocabulary

- **Class** - the blueprint (the cookie cutter).
- **Object / instance** - one thing made from the blueprint (one cookie).
- **Attribute** - a variable that belongs to an object or class.
- **Method** - a function that belongs to a class.
- **Constructor / initializer** - the code that sets up a new object (`__init__`).

### All four pillars in a tiny program

```python
class Animal:                      # abstraction: a simple idea
    def __init__(self, name):
        self._name = name          # encapsulation: data inside the object

    def speak(self):
        return "..."

class Dog(Animal):                 # inheritance: Dog reuses Animal
    def speak(self):               # polymorphism: same call, new behaviour
        return f"{self._name} says Woof"

class Cat(Animal):
    def speak(self):
        return f"{self._name} says Meow"

for pet in [Dog("Rex"), Cat("Tom"), Animal("Thing")]:
    print(pet.speak())
```

```text
Rex says Woof
Tom says Meow
...
```

The loop does not care which kind of animal it has. It just calls `speak()`.

---

## 5. Syntax and rules

```python
class ClassName:
    def __init__(self, value):      # set up each new object
        self.value = value          # instance attribute

    def action(self):               # method
        return self.value

obj = ClassName(10)                 # create an object
obj.action()                        # call a method
```

Rules to remember:

- Class names use `CapWords` by convention (`BankAccount`).
- Methods take `self` as their first parameter.
- Every value in Python is already an object, even `5` and `"hi"`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Procedural vs object-oriented

```python
# Procedural: data and functions are separate
balance = 100
def deposit(b, amount):
    return b + amount
balance = deposit(balance, 50)
print("procedural:", balance)

# Object-oriented: data and function live together
class Wallet:
    def __init__(self, balance):
        self.balance = balance
    def deposit(self, amount):
        self.balance += amount

w = Wallet(100)
w.deposit(50)
print("oop:", w.balance)
```

```text
procedural: 150
oop: 150
```

### Example 2: Many independent objects

```python
class Counter:
    def __init__(self):
        self.count = 0
    def hit(self):
        self.count += 1

a, b = Counter(), Counter()
a.hit(); a.hit(); b.hit()
print(a.count, b.count)
```

```text
2 1
```

Each object keeps its **own** data.

### Example 3: Everything is an object

```python
for thing in [5, "hi", [1, 2], len, Counter]:
    print(type(thing).__name__, isinstance(thing, object))
```

```text
int True
str True
list True
builtin_function_or_method True
type True
```

### Example 4: Practice

Model a `Book` with `title`, `pages` and a method `read(n)` that tracks how many pages have been read. Then decide: would a plain function have been enough?

---

## 8. Common mistakes

### Mistake 1: Thinking every program must use classes.

Python does not force OOP. A short script with two functions is often clearer than a class with one method. If a class has only `__init__` and one other method, ask yourself whether a plain function would do the same job. Use classes when you have state plus behaviour, not just to look advanced.

### Mistake 2: Mixing up a class and an object.

A class is the blueprint, an object is the thing built from it. `Dog` is a class; `Dog('Rex')` is an object. Beginners often write `Dog.speak()` when they mean `Dog('Rex').speak()`. The first call has no object to work on, so Python complains about a missing `self` argument.

### Mistake 3: Using inheritance just to reuse code.

Inheritance means *is-a*: a `Dog` **is an** `Animal`. If the relationship is *has-a* (a `Car` **has an** `Engine`), put an `Engine` object inside the car instead. Wrong inheritance creates tangled hierarchies that are painful to change later.

### Mistake 4: Believing Python enforces privacy.

Python has no real `private` keyword. A leading underscore (`_balance`) is a **polite request** to other programmers, not a lock. Anyone can still read `obj._balance`. Treat it as a convention and design accordingly.

---

## 9. Edge cases

### 1. Everything is already an object.

Numbers, strings, functions, modules and even classes are objects in Python. That is why `(5).bit_length()` works. OOP is not an add-on to Python; it is built into the language at every level.

### 2. Classes are objects too.

A class is an object of type `type`. You can store a class in a variable, pass it to a function or return it. This is the doorway to advanced topics such as metaclasses and class factories.

### 3. Python uses duck typing.

Python does not require two classes to share a parent to be used the same way. If both have a `speak()` method, `pet.speak()` works for both. This is polymorphism without inheritance.

### 4. Data can be added to objects later.

In normal classes you can attach a brand-new attribute after the object exists (`obj.extra = 1`). This is flexible but can hide typos, which is why tools such as `__slots__` and dataclasses exist.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Classes | The blueprint for objects |
| Objects | Instances built from a class |
| Encapsulation | Bundling and protecting data |
| Inheritance | Reusing a parent class |
| Polymorphism | Same call, different behaviour |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name the four OOP pillars with an example of each.
- [ ] I can say when OOP is a good choice and when it is overkill.
