---
title: "IntFlag"
type: python-concept
level: 5
topic: 24
tags: [intflag]
---

## 1. What is it?

**`IntFlag` is a `Flag` whose members are also integers, so they work with bitwise code and integer APIs.**

```python
from enum import IntFlag

class Perm(IntFlag):
    R = 4
    W = 2
    X = 1

mode = Perm.R | Perm.W
print(mode, int(mode), mode == 6)
```

```text
6 6 True
```

---

## 2. Why does it exist?

Many systems (file permissions, system calls, hardware registers, C libraries) use plain integers for flag sets. `IntFlag` gives readable names while remaining interchangeable with those integers.

---

## 3. When should I use it?

Use it when flags must be passed to or compared with integers. Use `Flag` when you want to keep flags separate from numbers.

---

## 4. How does it work?

### Works like an int

```python
print(Perm.R + Perm.W, Perm.R | 1, Perm(7))
print(bin(Perm.R | Perm.X))
```

```text
6 5 7
0b101
```

### Operators return members

Bitwise operators (`|`, `&`, `^`, `~`) keep the result as an `IntFlag`:

```python
x = Perm.R | Perm.W
print(type(x).__name__, x & Perm.W, x & ~Perm.W)
```

```text
Perm 2 4
```

### Arithmetic returns plain ints

```python
print(type(Perm.R + Perm.W).__name__)
```

```text
int
```

### Values outside the defined flags

By default (`boundary=KEEP`) unknown bits are kept:

```python
print(Perm(8))
```

```text
8
```

### Real example: permissions

```python
def to_octal(p): return oct(int(p))
print(to_octal(Perm.R | Perm.W | Perm.X))
```

```text
0o7
```

---

## 5. Syntax and rules

```python
class Name(IntFlag):
    A = 1
    B = 2
    C = 4
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compare with integers

```python
print(Perm.R == 4, Perm.R > Perm.X, sorted([Perm.R, Perm.X, Perm.W]))
```

```text
True True [<Perm.X: 1>, <Perm.W: 2>, <Perm.R: 4>]
```

### Example 2: Testing bits like an int

```python
print(bool(mode & Perm.W), bool(mode & Perm.X))
```

```text
True False
```

### Example 3: Invalid type

```python
Perm("read")
```

```text
ValueError: 'read' is not a valid Perm
```

### Example 4: Practice

Create `Features(IntFlag)` for a settings bitmask stored as an integer in a file, then decode a stored number into names.

---

## 8. Common mistakes

### Mistake 1: Treating arithmetic as flag operations.

`Perm.R + Perm.R` is `8`, not `R`. Use `|` for combining.

### Mistake 2: Mixing unrelated IntFlags.

They compare equal when their integer values match, hiding mistakes.

### Mistake 3: Using non-power-of-two values accidentally.

They behave as combinations. Check the values or use `auto()`.

### Mistake 4: Assuming unknown bits raise errors.

With the default boundary (`KEEP`) extra bits are accepted silently.

---

## 9. Edge cases

### 1. `str()` output (3.11+).

`str(Perm.R)` gives the number; use `.name` for text.

### 2. Negative values.

`~Perm.R` in 3.11+ stays within the defined bits (`CONFORM`-like behaviour for inversion).

### 3. `IntFlag` is slower than `Flag`.

Not usually relevant.

### 4. Iteration (3.11+).

Iterating a combination yields the single-bit members.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Flag | Non-int version |
| IntEnum | Plain int members |
| enum Module | Overview |
| Bitwise Operators | Underlying ops |
| int | Parent type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `IntFlag` to read and write integer bitmasks.
- [ ] I can explain the difference between `|` and `+`.
