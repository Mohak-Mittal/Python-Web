---
title: "Dunder Methods Overview"
type: python-concept
level: 5
topic: 23
tags: [dunder-methods-overview]
---

## 1. What is it?

**Dunder methods ("double underscore" methods, like `__init__` and `__len__`) are special methods that Python calls for you when you use built-in syntax or functions on your objects.**

```python
class Bag:
    def __init__(self, items): self.items = list(items)
    def __len__(self): return len(self.items)
    def __repr__(self): return f"Bag({self.items})"

b = Bag([1, 2, 3])
print(len(b), b)
```

```text
3 Bag([1, 2, 3])
```

You never write `b.__len__()`. Python calls it when you write `len(b)`.

---

## 2. Why does it exist?

They let your classes behave like built-in types: work with `len()`, `+`, `for`, `with`, `[]`, `print()` and more. This is how Python keeps one simple syntax for all objects.

---

## 3. When should I use it?

Define a dunder method when you want your class to support a piece of Python syntax. Define only what you need.

---

## 4. How does it work?

### Families

| Family | Examples | Triggered by |
|---|---|---|
| Creation | `__new__`, `__init__`, `__del__` | `Class()` |
| Text | `__str__`, `__repr__`, `__format__`, `__bytes__` | `print`, `repr`, `f"{x}"` |
| Comparison | `__eq__`, `__lt__`, ... | `==`, `<` |
| Arithmetic | `__add__`, `__sub__`, ... | `+`, `-` |
| Containers | `__len__`, `__getitem__`, `__contains__` | `len`, `x[i]`, `in` |
| Iteration | `__iter__`, `__next__` | `for` |
| Calling | `__call__` | `obj()` |
| Context | `__enter__`, `__exit__` | `with` |
| Attributes | `__getattr__`, `__setattr__`, `__delattr__` | `obj.x` |

### Call by Python, not by you

```python
class Loud:
    def __add__(self, other): return "added!"
    def __len__(self): return 99

print(Loud() + 1, len(Loud()))
```

```text
added! 99
```

### See what an object supports

```python
print([n for n in dir(list) if n.startswith("__") and "item" in n])
```

```text
['__class_getitem__', '__delitem__', '__getitem__', '__setitem__']
```

---

## 5. Syntax and rules

```python
class C:
    def __name__(self, ...): ...     # two underscores each side
```

Only use names Python defines. Inventing your own `__mything__` is discouraged because future Python versions may use it.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A tiny number-like class

```python
class Money:
    def __init__(self, v): self.v = v
    def __add__(self, o): return Money(self.v + o.v)
    def __repr__(self): return f"Money({self.v})"
    def __eq__(self, o): return self.v == o.v

print(Money(2) + Money(3), Money(1) == Money(1))
```

```text
Money(5) True
```

### Example 2: A container-like class

```python
class Deck:
    def __init__(self): self.cards = ["A", "K", "Q"]
    def __len__(self): return len(self.cards)
    def __getitem__(self, i): return self.cards[i]

d = Deck()
print(len(d), d[0], list(d), "K" in d)
```

```text
3 A ['A', 'K', 'Q'] True
```

### Example 3: Missing support

```python
len(object())
```

```text
TypeError: object of type 'object' has no len()
```

### Example 4: Practice

Make a `Playlist` class that supports `len()`, indexing, `in`, `+` (joining) and a readable `repr`.

---

## 8. Common mistakes

### Mistake 1: Calling dunder methods directly.

`obj.__len__()` works but `len(obj)` is the correct form; it also applies checks the direct call skips.

### Mistake 2: Inventing new dunder names.

Names with double underscores are reserved for Python. Use a normal or single-underscore name for your own methods.

### Mistake 3: Returning the wrong type.

`__len__` must return an int, `__bool__` a bool, `__str__` a str. Otherwise Python raises `TypeError`.

### Mistake 4: Implementing everything.

A class with fifty dunder methods is hard to maintain. Implement only the ones you truly need.

---

## 9. Edge cases

### 1. Python looks them up on the type.

Assigning `obj.__len__ = ...` on an instance has no effect on `len(obj)`.

### 2. Some have defaults on `object`.

`__repr__`, `__eq__`, `__hash__`, `__init__` exist on every object.

### 3. `NotImplemented` is a signal.

Binary operators return it to say "I do not know how", so Python tries the other side.

### 4. Not all dunders are methods.

`__name__`, `__doc__`, `__dict__`, `__slots__` are data attributes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Magic Methods and Operator Overloading | Operators |
| Special Method Lookup | How they are found |
| Python Data Model | The full picture |
| __init__() | Most common |
| __repr__() | Debug text |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name the main dunder families and what triggers them.
- [ ] I can make a class behave like a container.
