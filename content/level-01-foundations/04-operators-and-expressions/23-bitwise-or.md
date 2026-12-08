---
title: "Bitwise OR (|)"
type: python-operator
level: 1
topic: 4
tags: [bitwise-or]
---

## 1. What is it?

**`|` (bitwise OR) compares two numbers bit by bit. A result bit is `1` when at least one of the bits is `1`.**

```python
print(5 | 3)     # 7
```

```text
  101   (5)
| 011   (3)
-----
  111   (7)
```

---

## 2. Why does it exist?

OR is the tool for **setting bits** and combining flags.

---

## 3. When should I use it?

Use `|` to turn bits on, merge flags, and (on sets) make a union. Python 3.9+ also uses `|` to merge dictionaries and Python 3.10+ for type unions like `int | str`.

---

## 4. How does it work?

### Truth table (per bit)

| a | b | a \| b |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

### Examples

```python
print(12 | 3)       # 15  (1100 | 0011)
print(8 | 1)        # 9
```

### Combine flags

```python
BOLD, ITALIC, UNDERLINE = 1, 2, 4
style = BOLD | UNDERLINE
print(style)          # 5
```

### Set one bit

```python
n = 0b1000
n |= 0b0010
print(bin(n))         # 0b1010
```

### Other uses

```python
print({1, 2} | {2, 3})           # {1, 2, 3}
print({"a": 1} | {"b": 2})       # {'a': 1, 'b': 2}
```

---

## 5. Syntax and rules

```text
a | b
a |= b
```

---

## 6. Parameters and return values

Returns an `int`, a set (union) or a dict (merge), depending on the types.

---

## 7. My practical examples

### Example 1: Turn on a permission

```python
READ, WRITE = 1, 2
perm = READ
perm |= WRITE
print(perm)
```

### Example 2: Union of sets

```python
a = {"x", "y"}
b = {"y", "z"}
print(a | b)
```

### Example 3: Merge settings

```python
defaults = {"theme": "light", "size": 12}
user = {"size": 14}
print(defaults | user)
```

Output:

```text
{'theme': 'light', 'size': 14}
```

### Example 4: Practice

Combine three flag constants and print which flags are set.

---

## 8. Common mistakes

### Mistake 1: Using `|` instead of `or` in conditions

It does not short-circuit and has different precedence.

### Mistake 2: Forgetting that `|` merges dicts only in 3.9+

Older versions use `{**a, **b}`.

### Mistake 3: Mixing types

`1 | 2.5` raises `TypeError`.

---

## 9. Edge cases

### 1. Dict merge keeps the right-hand value

When keys repeat.

### 2. Type union syntax

`int | None` works in annotations (3.10+).

### 3. Negative numbers

Work with two's complement semantics.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Bitwise AND (&) | Mask bits |
| Bitwise XOR (^) | Toggle bits |
| or | Logical version |
| set union | `|` on sets |
| __or__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can set bits with `|`.
- [ ] I can merge sets and dicts with `|`.
- [ ] I can combine flags.
