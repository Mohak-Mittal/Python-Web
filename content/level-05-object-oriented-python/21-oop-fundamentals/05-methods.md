---
title: "Methods"
type: python-concept
level: 5
topic: 21
tags: [methods]
---

## 1. What is it?

**A method is a function that is defined inside a class and works with the class or its objects.**

```python
class Greeter:
    def hello(self, name):
        return f"Hello, {name}"

g = Greeter()
print(g.hello("Asha"))
print(type(Greeter.hello).__name__, type(g.hello).__name__)
```

```text
Hello, Asha
function method
```

Looked up on the **class**, `hello` is a plain function. Looked up on an **object**, it becomes a **bound method** that remembers the object.

---

## 2. Why does it exist?

Methods keep behaviour next to the data it uses. `account.deposit(50)` is easier to read and safer than a loose function `deposit(account, 50)` because the class decides what operations are allowed.

---

## 3. When should I use it?

Write a method when the action belongs to the object (`list.append`) rather than being a general tool. Pick the **kind** of method by what it needs: the object (instance method), the class (class method), or nothing (static method).

---

## 4. How does it work?

### The three kinds

| Kind | First parameter | Decorator | Typical use |
|---|---|---|---|
| Instance method | `self` | none | work with one object's data |
| Class method | `cls` | `@classmethod` | alternative constructors, class-wide data |
| Static method | none | `@staticmethod` | helper that fits the class topic |

### Why `self` appears automatically

Functions in a class are **descriptors**. When you write `g.hello("Asha")`, Python turns it into `Greeter.hello(g, "Asha")` by building a bound method.

```python
class Greeter:
    def hello(self, name):
        return f"Hello, {name}"

g = Greeter()
bound = g.hello
print(bound.__self__ is g)
print(bound.__func__ is Greeter.hello)
print(Greeter.hello(g, "Ravi"))
```

```text
True
True
Hello, Ravi
```

---

## 5. Syntax and rules

```python
class C:
    def instance_method(self, ...): ...

    @classmethod
    def class_method(cls, ...): ...

    @staticmethod
    def static_method(...): ...
```

Methods return `None` unless you write `return`. Methods can call each other with `self.other()`.

---

## 6. Parameters and return values

- `self` / `cls` are ordinary parameter names; the first parameter receives the object or class automatically.
- All other parameters work like normal function parameters (defaults, `*args`, `**kwargs`).
- The return value can be anything.

---

## 7. My practical examples

### Example 1: All three kinds

```python
class Temp:
    unit = "C"

    def __init__(self, deg):
        self.deg = deg

    def show(self):                 # instance
        return f"{self.deg}{self.unit}"

    @classmethod
    def freezing(cls):              # class
        return cls(0)

    @staticmethod
    def c_to_f(c):                  # static
        return c * 9 / 5 + 32

print(Temp(25).show())
print(Temp.freezing().show())
print(Temp.c_to_f(100))
```

```text
25C
0C
212.0
```

### Example 2: Methods calling methods

```python
class Cart:
    def __init__(self):
        self.items = []
    def add(self, price):
        self.items.append(price)
        return self                 # allows chaining
    def total(self):
        return sum(self.items)

print(Cart().add(5).add(7).total())
```

```text
12
```

### Example 3: Storing a bound method

```python
c = Cart()
add = c.add
add(10); add(20)
print(c.total())
```

```text
30
```

### Example 4: Practice

Add `__repr__` and a `clear()` method to `Cart`. Which kind of method is each?

---

## 8. Common mistakes

### Mistake 1: Forgetting `self` in the definition.

`def total():` inside a class breaks when called on an object because Python passes the object automatically. You see `takes 0 positional arguments but 1 was given`. Add `self` as the first parameter.

### Mistake 2: Forgetting `self.` when calling another method.

Inside a method, `add(5)` looks for a global function called `add`, not the method. You must write `self.add(5)`. The error is a confusing `NameError`.

### Mistake 3: Using a static method when you need the object.

A static method receives neither `self` nor `cls`, so it cannot read attributes. If you catch yourself passing the object into a static method, make it an instance method instead.

### Mistake 4: Returning nothing and then using the result.

A method with no `return` gives `None`. Writing `x = lst.sort()` style code with your own methods leaves `x` as `None` and fails later with a puzzling error.

---

## 9. Edge cases

### 1. A bound method is created on every access.

`g.hello is g.hello` is `False` because each attribute access builds a new bound method object. Compare them with `==`, which is `True`.

### 2. Methods are shared, not copied.

All objects share the same function stored on the class. Only the data is per-object. This saves memory.

### 3. You can call an instance method through the class.

`Greeter.hello(g, 'x')` works by passing the object manually. This is what `super().method()` effectively does.

### 4. A function assigned to one object is not a method.

`g.f = lambda: 1` stores a plain function on the object; no `self` is added when you call `g.f()`. Only functions stored on the **class** become bound.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Instance Methods | Use `self` |
| Class Methods | Use `cls` |
| Static Methods | Use neither |
| Descriptors | How binding works |
| Dynamic Methods | Adding methods at runtime |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write instance, class and static methods and say when each fits.
- [ ] I can explain what `__self__` and `__func__` are on a bound method.
