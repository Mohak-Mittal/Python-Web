---
title: "Method Overriding"
type: python-concept
level: 5
topic: 21
tags: [method-overriding]
---

## 1. What is it?

**Method overriding is when a child class defines a method with the same name as one in its parent, replacing the parent's version for objects of the child.**

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):             # override
        return "Woof"

print(Animal().speak(), Dog().speak())
```

```text
... Woof
```

---

## 2. Why does it exist?

Children often need to behave a little differently from the parent. Overriding lets them change that one behaviour while keeping everything else.

---

## 3. When should I use it?

Override when the child needs different behaviour for an inherited method. Use `super()` inside it if you want to extend the parent's behaviour instead of replacing it completely.

---

## 4. How does it work?

### Python finds the nearest definition

Lookup starts at the object's class and walks up the MRO, so the child's method hides the parent's.

### Extend with `super()`

```python
class Base:
    def describe(self):
        return "Base"

class Child(Base):
    def describe(self):
        return super().describe() + " -> Child"

print(Child().describe())
```

```text
Base -> Child
```

### Same signature

Override with the same (or a compatible) parameter list so existing callers still work.

### Overriding special methods

`__str__`, `__eq__`, `__repr__` are overridden the same way, and replace what `object` provides.

```python
class P:
    def __init__(self, n): self.n = n
    def __str__(self): return f"P({self.n})"
print(P(1))
```

```text
P(1)
```

---

## 5. Syntax and rules

```python
class Parent:
    def method(self, x): ...

class Child(Parent):
    def method(self, x):         # same name and compatible signature
        result = super().method(x)
        return result
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Replace completely

```python
class Payment:
    def fee(self, amt): return 0
class CardPayment(Payment):
    def fee(self, amt): return amt * 0.02

for p in (Payment(), CardPayment()):
    print(p.fee(200))
```

```text
0
4.0
```

### Example 2: Extend

```python
class Logger:
    def log(self, msg): return f"LOG: {msg}"
class TimedLogger(Logger):
    def log(self, msg): return "12:00 " + super().log(msg)

print(TimedLogger().log("hi"))
```

```text
12:00 LOG: hi
```

### Example 3: Calling the parent explicitly

```python
class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B+" + A.hi(self)

print(B().hi())
```

```text
B+A
```

### Example 4: Practice

Create `Employee.pay()` and override it in `Manager` to add a bonus using `super().pay()`.

---

## 8. Common mistakes

### Mistake 1: Changing the signature.

If the child's `method(self, x, y)` requires an extra argument, code written for the parent breaks with `TypeError`. Add new parameters with defaults.

### Mistake 2: Forgetting to call `super()` when needed.

If the parent does important setup (logging, validation), skipping it silently loses it.

### Mistake 3: Misspelling the method name.

`speek()` creates a new method instead of overriding `speak()`. The parent's version runs and you get no error.

### Mistake 4: Returning a different kind of value.

The child should return the same kind of thing. Returning a string where the parent returned a number breaks callers.

---

## 9. Edge cases

### 1. Class methods and static methods can be overridden too.

Use the same decorator in the child, or you replace it with a different kind of method.

### 2. Calling an overridden method from the parent's code.

If the parent's `run()` calls `self.step()`, it will use the child's `step()`. This is the base of the template-method pattern.

### 3. Properties can be overridden.

A child can redefine a property, but it must redefine the setter too if it needs one.

### 4. `@typing.override` (3.12+).

Python 3.12 added `typing.override`, a marker that lets type checkers warn when the parent has no such method.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Inheritance | Where overriding happens |
| super() | Reach the parent's version |
| Polymorphism | Result of overriding |
| Method Resolution Order | Which version wins |
| Abstract Methods | Must be overridden |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can override a method and still call the parent's version.
- [ ] I can keep the same signature so callers keep working.
