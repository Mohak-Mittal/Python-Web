---
title: "self"
type: python-concept
level: 5
topic: 21
tags: [self]
---

## 1. What is it?

**`self` is the conventional name for the first parameter of an instance method. It refers to the object the method was called on.**

```python
class Dog:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return f"{self.name} says Woof"

rex = Dog("Rex")
print(rex.speak())
```

```text
Rex says Woof
```

When you write `rex.speak()`, Python quietly calls `Dog.speak(rex)`, so inside the method `self` **is** `rex`.

---

## 2. Why does it exist?

Methods are shared by all objects. Each call needs to know *which* object to work on. `self` is how a method reaches that object's data.

---

## 3. When should I use it?

Use `self` whenever a method must read or change an object's attributes or call another method of the same object. It is required as the first parameter of every instance method.

---

## 4. How does it work?

### `self` is a normal parameter

It is not a keyword. Python just fills it in:

```python
class A:
    def who(self):
        return id(self) == id(a)

a = A()
print(a.who())
print(A.who(a))
```

```text
True
True
```

### Two objects, one method, different `self`

```python
class Counter:
    def __init__(self):
        self.n = 0
    def inc(self):
        self.n += 1

c1, c2 = Counter(), Counter()
c1.inc(); c1.inc(); c2.inc()
print(c1.n, c2.n)
```

```text
2 1
```

### Inside `__init__`

`self` is the brand-new, still-empty object, so `self.name = name` is what creates the attribute.

---

## 5. Syntax and rules

```python
class C:
    def method(self, other_params):
        self.attr = 1          # set
        print(self.attr)       # read
        self.other_method()    # call another method
```

Rules: first parameter, any valid name (but use `self`), not passed by the caller.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Self in action

```python
class Person:
    def __init__(self, name):
        self.name = name
    def greet(self, other):
        return f"{self.name} greets {other.name}"

a, b = Person("Asha"), Person("Ravi")
print(a.greet(b))
```

```text
Asha greets Ravi
```

### Example 2: Method calling method

```python
class Calc:
    def __init__(self, x):
        self.x = x
    def double(self):
        return self.x * 2
    def quad(self):
        return self.double() * 2

print(Calc(3).quad())
```

```text
12
```

### Example 3: Return self for chaining

```python
class Builder:
    def __init__(self):
        self.parts = []
    def add(self, p):
        self.parts.append(p)
        return self

print(Builder().add("a").add("b").parts)
```

```text
['a', 'b']
```

### Example 4: Practice

Write a `Point` class with a `distance_to(self, other)` method. Test it with two points.

---

## 8. Common mistakes

### Mistake 1: Leaving `self` out of the method definition.

Python still passes the object, so `def hi():` gets one argument too many and fails with a `TypeError`. Always list `self` first.

### Mistake 2: Forgetting `self.` before an attribute name.

`name` is a local variable that disappears when the method ends, while `self.name` is stored on the object. This is the most common beginner bug.

### Mistake 3: Passing `self` manually.

Writing `obj.method(obj)` supplies two objects and fails. The dot syntax already adds `self`.

### Mistake 4: Using `self` in a static or class method.

Static methods get nothing and class methods get `cls`, so `self` is undefined (`NameError`).

---

## 9. Edge cases

### 1. `self` can be another name.

`def f(this)` works. Linters and readers dislike it, so keep `self`.

### 2. Inside nested functions `self` is captured.

A function defined inside a method can use `self` from the enclosing scope (a closure), which is handy for callbacks.

### 3. `self` is bound at call time.

A bound method stored in a variable (`f = obj.m`) keeps its own `self`, even if you later rebind the name `obj`.

### 4. Assigning `self = something` only changes the local name.

It does not replace the real object. You cannot swap an object for another by assigning to `self`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Instance Methods | Where `self` lives |
| cls | Class equivalent |
| __init__() | Where attributes are created |
| Methods | Binding rules |
| Object References | Why `self = x` doesn't replace |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain what `self` is bound to on every call.
- [ ] I can chain methods by returning `self`.
