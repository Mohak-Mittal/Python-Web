---
title: "Bitwise NOT (~)"
type: python-operator
level: 1
topic: 4
tags: [bitwise-not]
---

## 1. What is it?

**`~` (bitwise NOT) flips every bit of a number. For Python integers, `~x` equals `-x - 1`.**

```python
print(~5)     # -6
print(~0)     # -1
print(~-1)    # 0
```

---

## 2. Why does it exist?

Flipping bits is used to build masks and clear bits (`x & ~mask`).

---

## 3. When should I use it?

Use `~` mainly to clear bits: `flags &= ~WRITE`. It is rare in everyday programs.

---

## 4. How does it work?

### Why `-x - 1`?

Python integers use two's complement with unlimited width. Flipping all bits of `5` (`...000101`) gives `...111010`, which represents `-6`.

```python
for n in (0, 1, 5, -5):
    print(n, ~n)
```

Output:

```text
0 -1
1 -2
5 -6
-5 4
```

### Clear a bit

```python
WRITE = 0b010
perm = 0b111
perm &= ~WRITE
print(bin(perm))      # 0b101
```

### Get the lowest 8 bits of the inversion

```python
print(~5 & 0xFF)      # 250
```

### On booleans

```python
print(~True)         # -2
print(~False)        # -1
```

This surprises many people. Use `not` for logic.

---

## 5. Syntax and rules

```text
~a
```

Unary operator; works on integers.

---

## 6. Parameters and return values

Returns an `int`.

---

## 7. My practical examples

### Example 1: Invert in 8 bits

```python
n = 0b00001111
print(format(~n & 0xFF, "08b"))
```

Output:

```text
11110000
```

### Example 2: Remove a permission

```python
READ, WRITE, EXEC = 1, 2, 4
perm = READ | WRITE | EXEC
perm &= ~EXEC
print(perm)
```

Output:

```text
3
```

### Example 3: Next lower negative

```python
print(~10)
```

### Example 4: Practice

Show that `~x == -x - 1` for ten numbers.

---

## 8. Common mistakes

### Mistake 1: Using `~` as logical not

`~True` is `-2`, which is truthy.

### Mistake 2: Expecting an unsigned result

Python has no fixed width.

### Mistake 3: Using it on floats

`TypeError`.

---

## 9. Edge cases

### 1. Mask to the desired width

`~x & 0xFF`.

### 2. `~` on a large number is still fine

No overflow in Python.

### 3. Used by libraries

pandas uses `~` to negate boolean masks.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| not | Logical negation |
| Bitwise AND (&) | Used with `~` to clear bits |
| Unary Operators | `~` is one |
| Two's complement | How negatives are stored |
| __invert__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know `~x == -x - 1`.
- [ ] I can clear bits using `& ~mask`.
- [ ] I avoid `~` for logic.
