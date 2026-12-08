---
title: "Flag"
type: python-concept
level: 5
topic: 24
tags: [flag]
---

## 1. What is it?

**`Flag` is an enumeration for **combinable options**. Members can be joined with `|`, tested with `&`, and removed with `~`.**

```python
from enum import Flag, auto

class Perm(Flag):
    READ = auto()
    WRITE = auto()
    EXEC = auto()

p = Perm.READ | Perm.WRITE
print(p.name, p.value)
print(Perm.READ in p, Perm.EXEC in p)
```

```text
READ|WRITE 3
True False
```

---

## 2. Why does it exist?

Options like file permissions or feature switches are sets of yes/no choices. A `Flag` stores them compactly and offers readable operators.

---

## 3. When should I use it?

Use it when several options can be on at the same time (permissions, display styles, regex-like flags).

---

## 4. How does it work?

### Values are bit masks

`auto()` gives powers of two: 1, 2, 4, 8, ...

```python
print([(m.name, m.value) for m in Perm])
```

```text
[('READ', 1), ('WRITE', 2), ('EXEC', 4)]
```

### Operators

| Expression | Meaning |
|---|---|
| `A \| B` | union |
| `A & B` | intersection |
| `A ^ B` | symmetric difference |
| `~A` | complement within the defined flags |
| `x in y` | all bits of `x` are in `y` |

```python
rw = Perm.READ | Perm.WRITE
print(rw & Perm.WRITE, rw ^ Perm.READ, ~rw)
print(bool(Perm.READ & Perm.WRITE))
```

```text
Perm.WRITE Perm.WRITE Perm.EXEC
False
```

### Zero means no flags

```python
print(Perm(0), bool(Perm(0)))
```

```text
Perm(0) False
```

### Named combinations

```python
class Access(Flag):
    R = 4
    W = 2
    X = 1
    RW = R | W
    RWX = R | W | X
print(Access.RW, Access.R in Access.RWX)
```

```text
Access.RW True
```

### Iterating a combination (3.11+)

```python
print([m.name for m in Perm.READ | Perm.EXEC])
```

```text
['READ', 'EXEC']
```

---

## 5. Syntax and rules

```python
class Name(Flag):
    A = auto()
    B = auto()
combo = Name.A | Name.B
Name.A in combo
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Checking permission

```python
def can_write(p): return Perm.WRITE in p
print(can_write(Perm.READ), can_write(rw))
```

```text
False True
```

### Example 2: Removing a flag

```python
print(rw & ~Perm.READ)
```

```text
Perm.WRITE
```

### Example 3: Not comparable with ints

```python
print(Perm.READ == 1)
```

```text
False
```

### Example 4: Practice

Create `TextStyle(Flag)` with BOLD, ITALIC, UNDERLINE and a function that returns the CSS style list for a combination.

---

## 8. Common mistakes

### Mistake 1: Using `+` instead of `|`.

`Perm.READ + Perm.WRITE` raises `TypeError`; use `|`.

### Mistake 2: Comparing with raw integers.

`Perm.READ == 1` is `False` for a plain `Flag`; use `IntFlag` if integers are needed.

### Mistake 3: Non power-of-two values.

Values such as `3` are treated as combinations (aliases). Use `auto()` to avoid mistakes.

### Mistake 4: Using `in` for "any" checks.

`x in y` means **all** bits of `x`. For "any" use `bool(x & y)`.

---

## 9. Edge cases

### 1. `~` is bounded.

In 3.11+ `~Perm.READ` is the combination of the other defined flags, not an infinite mask.

### 2. Boundary handling.

The `boundary` class option (`STRICT`, `CONFORM`, `EJECT`, `KEEP`) controls what happens with values outside the defined bits.

### 3. Combination names.

`(Perm.READ | Perm.EXEC).name` is `'READ|EXEC'` in 3.11+.

### 4. Empty flag is falsy.

`Perm(0)` is false; members are true.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| IntFlag | Int-compatible flags |
| Enum | Base class |
| enum Module | Overview |
| Bitwise Operators | Underlying ops |
| IntEnum | Plain int members |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can combine and test flags.
- [ ] I can explain `in` versus `&` checks.
