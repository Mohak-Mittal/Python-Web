---
title: "Polymorphism"
type: python-concept
level: 5
topic: 21
tags: [polymorphism]
---

## 1. What is it?

**Polymorphism means "many forms": the same call (`speak()`) works on different kinds of objects, and each responds in its own way.**

```python
class Dog:
    def speak(self): return "Woof"
class Cat:
    def speak(self): return "Meow"
class Robot:
    def speak(self): return "Beep"

for thing in (Dog(), Cat(), Robot()):
    print(thing.speak())
```

```text
Woof
Meow
Beep
```

None of these classes share a parent. Python only cares that each has a `speak()` method (**duck typing**).

---

## 2. Why does it exist?

Code that works with the *behaviour* rather than the *exact type* is shorter and easier to extend. Add a new class with a `speak()` method and old code works with it unchanged.

---

## 3. When should I use it?

Use polymorphism when you have several kinds of objects that support the same operation: shapes with `area()`, files with `read()`, payments with `pay()`.

---

## 4. How does it work?

### Forms of polymorphism in Python

| Form | Example |
|---|---|
| Duck typing | any object with `.speak()` works |
| Inheritance + overriding | `Shape.area()` overridden in `Circle`, `Square` |
| Operator overloading | `+` works for numbers, strings, lists |
| Built-in functions | `len()` works on lists, strings, dicts |

### Inheritance-based

```python
class Shape:
    def area(self): raise NotImplementedError
class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2
class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return round(3.14159 * self.r ** 2, 2)

for s in (Square(2), Circle(1)):
    print(type(s).__name__, s.area())
```

```text
Square 4
Circle 3.14
```

### Built-in example

```python
print(len("abc"), len([1, 2]), len({1: "a"}))
print(1 + 2, "a" + "b", [1] + [2])
```

```text
3 2 1
3 ab [1, 2]
```

---

## 5. Syntax and rules

```python
def process(obj):
    return obj.action()     # works for any object that has .action()
```

No special keyword is required. Overriding uses the same method name in several classes.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function accepting many types

```python
def total_area(shapes):
    return sum(s.area() for s in shapes)

print(total_area([Square(2), Square(3)]))
```

```text
13
```

### Example 2: Duck typing with a file-like object

```python
import io
def first_line(f):
    return f.readline().strip()

print(first_line(io.StringIO("hello\nworld")))
```

```text
hello
```

### Example 3: Operator overloading

```python
class Money:
    def __init__(self, v): self.v = v
    def __add__(self, other): return Money(self.v + other.v)
    def __repr__(self): return f"Money({self.v})"

print(Money(5) + Money(7))
```

```text
Money(12)
```

### Example 4: Practice

Create `Circle`, `Square` and `Triangle` classes with `area()` and `perimeter()` and print both for a list of shapes.

---

## 8. Common mistakes

### Mistake 1: Checking types with `if type(x) == ...`.

Long `if/elif` chains for each type defeat polymorphism. Call the method and let each class decide.

### Mistake 2: Method names that almost match.

`speak()` vs `Speak()` vs `speaks()` mean different methods, so the loop raises `AttributeError`. Agree on exact names.

### Mistake 3: Different return types for the same method.

If `area()` returns a number in one class and a string in another, callers break. Keep the same *meaning* of the result.

### Mistake 4: Assuming polymorphism needs inheritance.

In Python, duck typing is enough. Forcing a common parent is often unnecessary.

---

## 9. Edge cases

### 1. Missing method fails at runtime.

Duck typing is checked only when the call happens. An object without `speak()` raises `AttributeError` at that moment.

### 2. `NotImplementedError` vs abstract methods.

Raising `NotImplementedError` fails at call time. `@abstractmethod` fails earlier, at object creation.

### 3. Built-ins use special methods.

`len(x)` calls `x.__len__()`, so your own class works with `len()` once you define `__len__`.

### 4. Subtype substitution.

A child class object can be used wherever the parent is expected, provided it keeps the same contract.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Method Overriding | Redefine in the child |
| Inheritance | Shared parent |
| Abstraction | Common interface |
| Duck typing | Behaviour over type |
| Magic Methods and Operator Overloading | Built-in polymorphism |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a loop that calls one method on different classes.
- [ ] I can explain duck typing.
