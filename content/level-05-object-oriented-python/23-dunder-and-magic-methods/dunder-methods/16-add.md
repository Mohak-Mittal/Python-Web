---
title: "__add__()"
type: python-method
level: 5
topic: 23
tags: [add]
---

## 1. What is it?

**`__add__(self, other)` defines the `+` operator for your objects.**

```python
class Vector:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x + other.x, self.y + other.y)
    def __repr__(self): return f"Vector({self.x}, {self.y})"

print(Vector(1, 2) + Vector(3, 4))
```

```text
Vector(4, 6)
```

---

## 2. Why does it exist?

`a + b` reads far better than `a.add(b)` and matches how numbers, strings and lists already behave.

---

## 3. When should I use it?

Define it when "adding" two of your objects has an obvious meaning (vectors, money, durations, joining collections).

---

## 4. How does it work?

### Steps for `a + b`

1. `a.__add__(b)`.
2. If it returns `NotImplemented`, try `b.__radd__(a)`.
3. Otherwise `TypeError: unsupported operand type(s)`.

### Support `sum()`

`sum(items)` starts from `0`, so `0 + first` needs `__radd__`:

```python
class Money:
    def __init__(self, v): self.v = v
    def __add__(self, o):
        if isinstance(o, Money): return Money(self.v + o.v)
        if o == 0: return self
        return NotImplemented
    __radd__ = __add__
    def __repr__(self): return f"Money({self.v})"

print(sum([Money(1), Money(2), Money(3)]))
```

```text
Money(6)
```

### Return a new object

`+` should not change its operands. Mutation belongs to `+=` (`__iadd__`).

---

## 5. Syntax and rules

```python
def __add__(self, other):
    if not isinstance(other, type(self)):
        return NotImplemented
    return type(self)(self.a + other.a)
```

---

## 6. Parameters and return values

- `other`: the right operand.
- Returns the result (usually a new object) or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Joining custom lists

```python
class Playlist:
    def __init__(self, songs): self.songs = list(songs)
    def __add__(self, o):
        if not isinstance(o, Playlist): return NotImplemented
        return Playlist(self.songs + o.songs)

print((Playlist(["a"]) + Playlist(["b", "c"])).songs)
```

```text
['a', 'b', 'c']
```

### Example 2: Unsupported operand

```python
Vector(1, 2) + 5
```

```text
TypeError: unsupported operand type(s) for +: 'Vector' and 'int'
```

### Example 3: Operands unchanged

```python
a, b = Vector(1, 1), Vector(2, 2)
c = a + b
print(a, b, c)
```

```text
Vector(1, 1) Vector(2, 2) Vector(3, 3)
```

### Example 4: Practice

Create a `Duration(seconds)` class where `+` adds seconds and supports `sum()`.

---

## 8. Common mistakes

### Mistake 1: Changing `self` inside `__add__`.

`a + b` would then silently change `a`. Always build and return a new object.

### Mistake 2: Raising `TypeError` yourself.

Return `NotImplemented` so the other side's `__radd__` gets a chance.

### Mistake 3: Forgetting `__radd__`.

`sum()` and `5 + obj` fail without it.

### Mistake 4: Returning a different type unexpectedly.

Keep the result type predictable (`type(self)` so subclasses keep their type).

---

## 9. Edge cases

### 1. Strings and lists have their own `+`.

`"a" + obj` calls `str.__add__` first; it returns `NotImplemented` and then your `__radd__` runs.

### 2. `+=` falls back to `+`.

If `__iadd__` is missing, `a += b` becomes `a = a + b`.

### 3. Associativity.

`a + b + c` is `(a + b) + c`; floats make this inexact, so do not assume exact associativity.

### 4. Subclass priority.

If the right operand is a subclass overriding `__radd__`, it is tried first.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __sub__() | Subtraction |
| __iadd__() | In-place add |
| Magic Methods and Operator Overloading | Reflection |
| sum() | Uses `0 + x` |
| __mul__() | Multiplication |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload `+` with reflection and `sum()` support.
- [ ] I can keep operands unchanged.
