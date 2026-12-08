---
title: "__class__"
type: python-concept
level: 5
topic: 23
tags: [class]
---

## 1. What is it?

**`__class__` is the attribute that holds the class of an object. `obj.__class__` is normally the same as `type(obj)`.**

```python
class Dog: pass
d = Dog()
print(d.__class__ is Dog, type(d) is Dog, d.__class__.__name__)
```

```text
True True Dog
```

---

## 2. Why does it exist?

It lets code ask "what class am I?" without hard-coding names, which is vital for inheritance-friendly code (`self.__class__(...)`, `type(self).__name__`).

---

## 3. When should I use it?

Use `type(self)` or `self.__class__` to create new objects of the same class, print the class name in `__repr__`, and access class-level data from instance methods.

---

## 4. How does it work?

### Typical uses

```python
class Shape:
    def __repr__(self): return f"{self.__class__.__name__}()"
    def clone(self): return self.__class__()

class Circle(Shape): pass
print(Circle(), Circle().clone())
```

```text
Circle() Circle()
```

### Class attributes through the class

```python
class Counter:
    count = 0
    def __init__(self):
        self.__class__.count += 1
a, b = Counter(), Counter()
print(Counter.count)
```

```text
2
```

### Reassigning (advanced)

`obj.__class__ = Other` changes the class of an existing object, if both have compatible layouts:

```python
class A:
    def hi(self): return "A"
class B:
    def hi(self): return "B"
x = A()
x.__class__ = B
print(x.hi())
```

```text
B
```

### `type` vs `__class__`

`type(obj)` is the real class. `__class__` is an attribute that a proxy can fake, so `isinstance` may disagree with `type(obj)`.

---

## 5. Syntax and rules

```python
obj.__class__            # the class
type(obj)                # same, almost always
obj.__class__.__name__   # class name
obj.__class__ = Other    # advanced: switch class
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: In __repr__ of subclasses

```python
class Base:
    def __repr__(self): return f"<{type(self).__name__}>"
class Child(Base): pass
print(Base(), Child())
```

```text
<Base> <Child>
```

### Example 2: Class of a class

```python
print(Dog.__class__, type(Dog), int.__class__)
```

```text
<class 'type'> <class 'type'> <class 'type'>
```

### Example 3: Incompatible layouts

```python
(5).__class__ = str
```

```text
TypeError: __class__ assignment only supported for mutable types or ModuleType subclasses
```

### Example 4: Practice

Add a `copy()` method to a base class that builds a new object using `self.__class__` and test it with subclasses.

---

## 8. Common mistakes

### Mistake 1: Hard-coding the class name.

`return Shape()` in `clone` ignores subclasses. Use `self.__class__()`.

### Mistake 2: Using `__class__` on classes expecting the parent.

`Dog.__class__` is `type`, not `Animal`. Use `__bases__` or `__mro__` for parents.

### Mistake 3: Changing `__class__` carelessly.

It does not run `__init__` for the new class, so attributes may be missing.

### Mistake 4: Trusting it for security.

A proxy can lie about `__class__`; use `type()` for real checks.

---

## 9. Edge cases

### 1. Zero-argument `super()` uses a different `__class__`.

Inside a method, the compiler-created cell `__class__` refers to the class being defined, not the object's class.

### 2. Metaclass.

`Class.__class__` is the metaclass (default `type`).

### 3. `__class__` is overridable.

A property named `__class__` can fake the class, as `unittest.mock` does.

### 4. `type(obj) is Class` is strict.

`isinstance` uses `__class__` and subclassing together.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Classes | What it holds |
| isinstance() | Uses it |
| __mro__ | Parents |
| type | Built-in |
| Metaclasses | Class of classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build same-class objects with `type(self)`.
- [ ] I can explain `__class__` versus `__mro__`.
