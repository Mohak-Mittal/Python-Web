---
title: "Unary Operators"
type: python-concept
level: 1
topic: 4
tags: [unary-operators]
---

## 1. What is it?

**Unary operators work on only one value (operand).**

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+x` | Unary plus | `+5` | `5` |
| `-x` | Negation | `-5` | `-5` |
| `~x` | Bitwise NOT | `~5` | `-6` |
| `not x` | Logical NOT | `not True` | `False` |

---

## 2. Why does it exist?

Some operations need only one input, such as changing a sign or reversing a truth value.

---

## 3. When should I use it?

Use `-x` to flip signs, `not x` for negation, and `~x` for bit manipulation. `+x` is rarely needed.

---

## 4. How does it work?

### Examples

```python
x = 7
print(-x)        # -7
print(+x)        # 7
print(-(-x))     # 7
print(~x)        # -8
print(not x)     # False
```

### Precedence

Unary `-` binds tighter than `*` but **looser** than `**`:

```python
print(-2 ** 2)       # -4
print((-2) ** 2)     # 4
print(2 ** -2)       # 0.25
```

### Unary plus

It usually does nothing for numbers, but classes can define it with `__pos__`.

### Custom classes

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __neg__(self):
        return Vector(-self.x, -self.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

print(-Vector(1, 2))
```

Output:

```text
Vector(-1, -2)
```

---

## 5. Syntax and rules

```text
+a    -a    ~a    not a
```

Special methods: `__pos__`, `__neg__`, `__invert__`, `__bool__`.

---

## 6. Parameters and return values

`-x` and `+x` return numbers. `~x` returns an integer. `not x` returns a `bool`.

---

## 7. My practical examples

### Example 1: Opposite direction

```python
speed = 40
reverse = -speed
print(reverse)
```

### Example 2: Distance

```python
a, b = 3, 10
print(abs(a - b))
```

### Example 3: Toggle

```python
active = True
active = not active
print(active)
```

### Example 4: Practice

Add `__neg__` and `__abs__` to a `Point` class and test them.

---

## 8. Common mistakes

### Mistake 1: Expecting `--x` to be decrement

It is just double negation.

### Mistake 2: `++x`

Does nothing (double unary plus), not an increment.

### Mistake 3: Mixing `-x ** 2`

Is `-(x ** 2)`.

---

## 9. Edge cases

### 1. `-True` is `-1`

Bool acts as int.

### 2. `~` on bool surprises

`~True` is `-2`.

### 3. `-0.0` is a valid float

Different sign bit from `0.0`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arithmetic Operators | Binary + and - |
| Bitwise NOT (~) | Unary bitwise |
| not | Unary logical |
| Operator Precedence | Where unary operators sit |
| __neg__ / __pos__ / __invert__ | Special methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name and use the unary operators.
- [ ] I know their precedence.
- [ ] I can define `__neg__`.
