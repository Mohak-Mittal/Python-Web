---
title: "Instance Methods"
type: python-concept
level: 5
topic: 21
tags: [instance-methods]
---

## 1. What is it?

**An instance method is a function in a class whose first parameter, `self`, receives the object it was called on.** It is the default kind of method.

```python
class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

print(Rectangle(3, 4).area())
```

```text
12
```

---

## 2. Why does it exist?

Most behaviour depends on an object's own data. Instance methods give that behaviour direct access to the object's attributes through `self`.

---

## 3. When should I use it?

Use an instance method when the action reads or changes the state of one object. If it needs only the class, use a class method; if it needs neither, consider a static method or a plain function.

---

## 4. How does it work?

### The automatic first argument

```python
class Counter:
    def __init__(self):
        self.n = 0
    def inc(self, step=1):
        self.n += step
        return self.n

c = Counter()
print(c.inc(), c.inc(5))
print(Counter.inc(c, 2))
```

```text
1 6
8
```

`c.inc()` and `Counter.inc(c)` do the same thing; the dot form supplies `c` for you.

### Methods can change state or just report it

- **Mutators** change `self` (`deposit`).
- **Accessors / queries** only read (`balance_text`).

Good style: a method that changes state usually returns `None` (like `list.append`), and a method that calculates returns a value. Returning `self` allows chaining.

---

## 5. Syntax and rules

```python
class C:
    def name(self, a, b=1, *args, **kwargs):
        return ...
```

`self` is just a name; always use `self` so others can read your code.

---

## 6. Parameters and return values

- `self`: the object (supplied automatically).
- Any other parameters: normal function parameters.
- Return: any value; `None` if no `return`.

---

## 7. My practical examples

### Example 1: Mutator and query

```python
class Account:
    def __init__(self, bal=0):
        self.bal = bal
    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("amount must be positive")
        self.bal += amt
    def report(self):
        return f"Balance: {self.bal}"

a = Account()
a.deposit(100)
print(a.report())
```

```text
Balance: 100
```

### Example 2: Validation raises errors

```python
a.deposit(-5)
```

```text
ValueError: amount must be positive
```

### Example 3: Chaining with return self

```python
class Text:
    def __init__(self, s=""):
        self.s = s
    def add(self, part):
        self.s += part
        return self
    def upper(self):
        self.s = self.s.upper()
        return self

print(Text().add("hi ").add("there").upper().s)
```

```text
HI THERE
```

### Example 4: Practice

Write a `Stack` class with `push`, `pop`, `peek` and `size` instance methods (use a list inside).

---

## 8. Common mistakes

### Mistake 1: Omitting `self` in the parameter list.

The call `obj.method()` passes the object automatically, so a method defined without `self` receives one argument too many and raises `TypeError`.

### Mistake 2: Changing an attribute by forgetting `self.`.

`n += 1` inside a method raises `UnboundLocalError` because Python treats `n` as a local variable. Write `self.n += 1`.

### Mistake 3: Doing too much in one method.

A 60-line method that validates, calculates and prints is hard to test. Split it into small methods, each with one job.

### Mistake 4: Returning `self` by accident from a mutator.

If some mutators return `self` and others return `None`, users cannot predict what to expect. Pick one style per class.

---

## 9. Edge cases

### 1. `self` is not a keyword.

You could name it anything, but tools and readers expect `self`. Renaming it breaks conventions without any benefit.

### 2. Methods can be called on the class with an explicit object.

`Class.method(obj)` works and is what inheritance helpers use internally.

### 3. A method is looked up each call.

If you replace `Class.method` later, existing objects use the new version immediately.

### 4. Instance methods can create new objects.

`return type(self)(self.x + 1)` builds a new object of the same class, which works correctly for subclasses.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Methods | The overall idea |
| self | The first parameter |
| Class Methods | Receive `cls` |
| Static Methods | Receive nothing |
| Encapsulation | Methods guard the data |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write instance methods that read and change state.
- [ ] I can explain `obj.m()` versus `Class.m(obj)`.
