---
title: "__mul__()"
type: python-method
level: 5
topic: 23
tags: [mul]
---

## 1. What is it?

**`__mul__(self, other)` defines the `*` operator.**

```python
class Vector:
    def __init__(self, x, y): self.x, self.y = x, y
    def __mul__(self, k):
        if not isinstance(k, (int, float)):
            return NotImplemented
        return Vector(self.x * k, self.y * k)
    __rmul__ = __mul__
    def __repr__(self): return f"Vector({self.x}, {self.y})"

print(Vector(1, 2) * 3, 3 * Vector(1, 2))
```

```text
Vector(3, 6) Vector(3, 6)
```

---

## 2. Why does it exist?

Multiplication has many meanings: scaling, repeating, dot product, matrix product. `__mul__` lets your class pick the right one.

---

## 3. When should I use it?

Define it when `*` has an unambiguous meaning. Matrix multiplication has its own operator `@` (`__matmul__`), which avoids confusion with element-wise `*`.

---

## 4. How does it work?

### Scalar and reflected

`3 * v` calls `int.__mul__(3, v)`, which returns `NotImplemented`, so Python tries `v.__rmul__(3)`. For commutative cases just alias `__rmul__ = __mul__`.

### Sequence repeat

```python
print([1, 2] * 2, "ab" * 3)
```

```text
[1, 2, 1, 2] ababab
```

### Element-wise vs matrix

```python
class Mat:
    def __init__(self, rows): self.rows = rows
    def __matmul__(self, o):
        return Mat([[sum(a * b for a, b in zip(r, c)) for c in zip(*o.rows)] for r in self.rows])
    def __repr__(self): return f"Mat({self.rows})"

print(Mat(1, 2], [3, 4) @ Mat(1, 0], [0, 1))
```

```text
Mat(1, 2], [3, 4)
```

### Order for non-commutative types

For matrices `A * B != B * A`; `__rmul__` must compute `other * self`.

---

## 5. Syntax and rules

```python
def __mul__(self, other): ...
def __rmul__(self, other): ...        # other * self
def __imul__(self, other): ...        # *=
def __matmul__(self, other): ...      # @
```

---

## 6. Parameters and return values

- `other`: right operand; returns result or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Repeat a custom sequence

```python
class Pattern:
    def __init__(self, s): self.s = s
    def __mul__(self, n):
        if not isinstance(n, int): return NotImplemented
        return Pattern(self.s * n)
    __rmul__ = __mul__
print((Pattern("ab") * 2).s, (3 * Pattern("x")).s)
```

```text
abab xxx
```

### Example 2: Wrong operand

```python
Vector(1, 2) * "a"
```

```text
TypeError: can't multiply sequence by non-int of type 'Vector'
```

### Example 3: Dot product as a method

```python
class V:
    def __init__(self, *c): self.c = c
    def dot(self, o): return sum(a * b for a, b in zip(self.c, o.c))
print(V(1, 2, 3).dot(V(4, 5, 6)))
```

```text
32
```

### Example 4: Practice

Make a `Money` class where `Money * number` scales the amount, but `Money * Money` is not allowed.

---

## 8. Common mistakes

### Mistake 1: Using `*` for several meanings.

If `v * k` scales but `v * w` is a dot product, readers get confused. Use `@` or a `dot()` method.

### Mistake 2: Forgetting `__rmul__`.

`3 * v` fails with `TypeError` without it.

### Mistake 3: Accepting `bool` accidentally.

`True` is an `int`, so `v * True` works. Decide whether that is acceptable.

### Mistake 4: Mutating `self`.

Use `__imul__` for in-place scaling and return a new object in `__mul__`.

---

## 9. Edge cases

### 1. `str * int` and `list * int` repeat.

A negative count gives an empty result.

### 2. `@` is for matrices.

Python never uses it on built-ins; only `__matmul__` classes.

### 3. `numpy` overrides priority.

NumPy arrays use `__array_priority__` and `__array_ufunc__` to decide who handles `*`.

### 4. Chaining.

`a * b * c` is `(a * b) * c`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __add__() | Addition |
| __truediv__() | Division |
| __pow__() | Power |
| Magic Methods and Operator Overloading | Reflection |
| Dunder Methods Overview | Arithmetic family |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can support scalar multiplication both ways.
- [ ] I can separate `*` from `@` meanings.
