---
title: "Scope in Classes"
type: python-concept
level: 3
topic: 14
tags: [scope-in-classes]
---

## 1. What is it?

**Scope in classes: the body of a class creates a namespace for class attributes, but methods cannot see those names directly. They must use `self.name` or `ClassName.name`.**

```python
class Counter:
    start = 10                    # class attribute

    def show(self):
        return self.start         # not just `start`

print(Counter().show())
```

---

## 2. Why does it exist?

Class bodies are special: their names are not part of the LEGB chain for the methods inside.

---

## 3. When should I use it?

Remember it when writing methods that use class attributes, and when using comprehensions inside class bodies.

---

## 4. How does it work?

```python
class A:
    x = 5
    def f(self):
        # return x            # NameError!
        return self.x         # works
        # or return A.x

print(A().f())
```

### Class body executes like a block

```python
class B:
    items = [1, 2, 3]
    doubled = [i * 2 for i in items]     # OK: iterable of the first `for` is evaluated in class scope
    # doubled2 = [i * x for i in items]  # `x` class name inside comprehension: NameError
```

### Instance vs class attributes

```python
class C:
    shared = []          # class attribute
    def __init__(self):
        self.own = []    # instance attribute

a, b = C(), C()
a.shared.append(1)
print(b.shared)          # [1]
```

### Attribute lookup

instance → class → parent classes (the MRO).

---

## 5. Syntax and rules

```text
class C:
    attr = value
    def method(self): self.attr / C.attr
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Access

```python
class Circle:
    pi = 3.14159
    def area(self, r):
        return self.pi * r * r
print(Circle().area(2))
```

### Example 2: Override per instance

```python
class P:
    color = "red"
p = P()
p.color = "blue"
print(P.color, p.color)
```

### Example 3: Comprehension in class body

```python
class Q:
    base = [1, 2, 3]
    squares = [n * n for n in base]
print(Q.squares)
```

### Example 4: Practice

Explain why a method using a bare class attribute name fails and fix it two ways.

---

## 8. Common mistakes

### Mistake 1: Using a class attribute name without `self.`.

### Mistake 2: Shared mutable class attributes.

### Mistake 3: Using class variables inside comprehensions in the class body.

---

## 9. Edge cases

### 1. Class scope is skipped by nested functions.

### 2. Instance attributes shadow class attributes.

### 3. `ClassName.attr` always reaches the class attribute.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LEGB Rule | Class scope is not in the chain for methods |
| Object-Oriented Python | Level 05 |
| Name Resolution | Attribute lookup |
| Scope in Comprehensions | Related rule |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand class scope rules.
- [ ] I use `self.` and `ClassName.` correctly.
