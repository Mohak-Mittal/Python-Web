---
title: "Static Methods"
type: python-concept
level: 5
topic: 21
tags: [static-methods]
---

## 1. What is it?

**A static method is a function that lives in a class's namespace but receives neither the object nor the class automatically.** It is created with `@staticmethod`.

```python
class MathTools:
    @staticmethod
    def is_even(n):
        return n % 2 == 0

print(MathTools.is_even(10))
print(MathTools().is_even(7))
```

```text
True
False
```

---

## 2. Why does it exist?

A helper function sometimes belongs to a class by topic but needs no data from it. Putting it inside the class keeps related code together and avoids polluting the module's namespace.

---

## 3. When should I use it?

Use a static method for utility functions strongly related to the class (validation, conversion, formatting). If it never needs the class or object, a plain module-level function is often even better; use static methods when the grouping helps readers.

---

## 4. How does it work?

### No automatic first argument

```python
class Validator:
    @staticmethod
    def is_email(text):
        return "@" in text and "." in text.split("@")[-1]

print(Validator.is_email("a@b.com"))
print(Validator.is_email("nope"))
```

```text
True
False
```

### Comparison

```python
class Demo:
    def inst(self): return "instance"
    @classmethod
    def cls_m(cls): return "class"
    @staticmethod
    def stat(): return "static"

d = Demo()
print(d.inst(), d.cls_m(), d.stat())
print(Demo.cls_m(), Demo.stat())
```

```text
instance class static
class static
```

### Why not just a function?

A static method can be found through the class and its subclasses, shows up in documentation under the class, and can be overridden.

---

## 5. Syntax and rules

```python
class C:
    @staticmethod
    def name(a, b):
        return a + b

C.name(1, 2)
C().name(1, 2)     # also works
```

---

## 6. Parameters and return values

Normal parameters only. Nothing is injected, so `self` and `cls` do not exist inside.

---

## 7. My practical examples

### Example 1: Helper inside a class

```python
class Temperature:
    @staticmethod
    def c_to_f(c):
        return c * 9 / 5 + 32
    @staticmethod
    def f_to_c(f):
        return (f - 32) * 5 / 9

print(Temperature.c_to_f(37), Temperature.f_to_c(212))
```

```text
98.6 100.0
```

### Example 2: Used by another method

```python
class Password:
    def __init__(self, text):
        if not self.strong(text):
            raise ValueError("weak password")
        self.text = text

    @staticmethod
    def strong(text):
        return len(text) >= 8 and any(c.isdigit() for c in text)

print(Password("abcdef12").text)
print(Password.strong("abc"))
```

```text
abcdef12
False
```

### Example 3: Overriding in a subclass

```python
class Base:
    @staticmethod
    def hello(): return "base"
class Child(Base):
    @staticmethod
    def hello(): return "child"
print(Base.hello(), Child.hello())
```

```text
base child
```

### Example 4: Practice

Move a free function from one of your scripts into a class as a static method and compare which version reads better.

---

## 8. Common mistakes

### Mistake 1: Adding `self` to a static method.

With `@staticmethod` Python injects nothing, so `def f(self)` makes you pass an argument manually. Remove `self` or drop the decorator.

### Mistake 2: Using a static method that secretly needs class data.

Hard-coding `Temperature.factor` inside a static method breaks subclasses. If you need class data, use a class method.

### Mistake 3: Forgetting the decorator.

A normal function in a class called on an object receives the object as the first argument, causing `takes 1 positional argument but 2 were given`.

### Mistake 4: Turning everything into a static method.

A class full of static methods is just a module in disguise. Use a module with functions instead.

---

## 9. Edge cases

### 1. Calling through an object works.

`obj.static()` does not bind the object, so it behaves like `Class.static()`.

### 2. Static methods are plain functions underneath.

`Class.__dict__['name']` returns a `staticmethod` wrapper, but `Class.name` returns the underlying function.

### 3. They can be called without the decorator on the class only.

In Python 3, `Class.f()` works for an undecorated function when called through the class, but fails on objects. Always add the decorator for clarity.

### 4. Static methods can be called inside the class body (3.10+).

Since Python 3.10 a `staticmethod` object is directly callable, so you can use it while the class body is still running.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Methods | Overview |
| Class Methods | Receive `cls` |
| Instance Methods | Receive `self` |
| Functions | The same thing outside a class |
| Modules | Alternative home for helpers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between static, class and instance methods.
- [ ] I can write a helper as a static method and call it from another method.
