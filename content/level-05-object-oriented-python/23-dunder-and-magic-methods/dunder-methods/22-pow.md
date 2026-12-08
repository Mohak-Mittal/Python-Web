---
title: "__pow__()"
type: python-method
level: 5
topic: 23
tags: [pow]
---

## 1. What is it?

**`__pow__(self, other, modulo=None)` defines the `**` operator and the built-in `pow()`.**

```python
class Square:
    def __init__(self, side): self.side = side
    def __pow__(self, n, modulo=None):
        if not isinstance(n, int): return NotImplemented
        return Square(self.side ** n)
    def __repr__(self): return f"Square({self.side})"

print(Square(3) ** 2, pow(Square(2), 3))
```

```text
Square(9) Square(8)
```

---

## 2. Why does it exist?

Powers appear in math types: numbers, matrices, polynomials, unit quantities. `**` keeps expressions natural.

---

## 3. When should I use it?

Define it when repeated multiplication (or another power-like operation) makes sense for your type.

---

## 4. How does it work?

### Three-argument form

`pow(a, b, m)` computes `a ** b % m` efficiently. Your `__pow__` receives `modulo` for that case; if unsupported, return `NotImplemented` when `modulo` is not `None`.

```python
print(pow(2, 10), pow(2, 10, 1000))
```

```text
1024 24
```

### Precedence and associativity

`**` binds tighter than unary minus on its left and is **right-associative**:

```python
print(-2 ** 2, (-2) ** 2, 2 ** 3 ** 2, 2 ** -1)
```

```text
-4 4 512 0.5
```

### Matrix power by repeated multiplication

```python
class Fib:
    def __init__(self, m): self.m = m
    def __mul__(self, o):
        a, b = self.m, o.m
        return Fib(a[0][0]*b[0][0] + a[0][1]*b[1][0], a[0][0]*b[0][1] + a[0][1]*b[1][1,
                    [a[1][0]*b[0][0] + a[1][1]*b[1][0], a[1][0]*b[0][1] + a[1][1]*b[1][1]]])
    def __pow__(self, n):
        result, base = Fib(1, 0], [0, 1), self
        while n:
            if n & 1: result = result * base
            base = base * base
            n >>= 1
        return result

print((Fib(1, 1], [1, 0) ** 10).m[0][1])
```

```text
55
```

---

## 5. Syntax and rules

```python
def __pow__(self, exponent, modulo=None): ...
def __rpow__(self, base, modulo=None): ...    # base ** self
def __ipow__(self, exponent, modulo=None): ...
```

---

## 6. Parameters and return values

- `other` / `exponent`: the power.
- `modulo`: optional third argument from `pow(a, b, m)`.

---

## 7. My practical examples

### Example 1: Negative and fractional exponents

```python
print(2 ** -2, 9 ** 0.5, (-8) ** (1 / 3))
```

```text
0.25 3.0 (1.0000000000000002+1.7320508075688772j)
```

### Example 2: Zero to a negative power

```python
0 ** -1
```

```text
ZeroDivisionError: 0.0 cannot be raised to a negative power
```

### Example 3: Modular power

```python
print(pow(3, 200, 7), 3 ** 200 % 7)
```

```text
2 2
```

### Example 4: Practice

Implement `Polynomial.__pow__` using repeated multiplication for non-negative integer exponents.

---

## 8. Common mistakes

### Mistake 1: Forgetting the right-associativity.

`2 ** 3 ** 2` is `2 ** 9 = 512`, not `64`.

### Mistake 2: Expecting `-2 ** 2` to be 4.

It is `-(2 ** 2) = -4`. Use parentheses.

### Mistake 3: Ignoring `modulo`.

`pow(obj, 2, 5)` passes three arguments; a method with only one parameter raises `TypeError`.

### Mistake 4: Using `**` for huge exponents with modulus.

`a ** b % m` computes the full power first. Use `pow(a, b, m)`.

---

## 9. Edge cases

### 1. Negative base with fractional exponent.

Returns a complex number in Python 3.

### 2. `0 ** 0` is `1`.

A common convention that Python follows.

### 3. Int results stay exact.

`2 ** 100` is an exact huge integer.

### 4. `math.pow` always returns float.

`math.pow(2, 3)` is `8.0`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __mul__() | Repeated multiplication |
| __mod__() | Modular arithmetic |
| math module | `math.pow`, `isqrt` |
| Magic Methods and Operator Overloading | Reflection |
| pow() | Built-in |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload `**` with an optional modulo.
- [ ] I can explain `**` precedence rules.
