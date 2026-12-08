---
title: "Multiplication Operator (*)"
type: python-operator
level: 1
topic: 4
tags: [multiplication-operator]
---

## 1. What is it?

**The `*` operator multiplies numbers and also repeats strings, lists and tuples.**

```python
print(6 * 7)       # 42
print("ha" * 3)    # hahaha
print([0] * 4)     # [0, 0, 0, 0]
```

---

## 2. Why does it exist?

Multiplication is basic maths, and repetition is a handy shortcut for building patterns and initial lists.

---

## 3. When should I use it?

Use it for totals (price × quantity), areas, scaling, and repeating text or list items.

---

## 4. How does it work?

### Numbers

```python
print(4 * 5)        # 20
print(2 * 0.5)      # 1.0
print((1+2j) * 2)   # (2+4j)
```

### Sequence repetition

```python
print("-" * 20)
print((1, 2) * 2)      # (1, 2, 1, 2)
print([1, 2] * 2)      # [1, 2, 1, 2]
```

### Zero and negative counts

```python
print("a" * 0)     # ''
print("a" * -3)    # ''
```

### Other uses of `*` (not multiplication)

```python
def total(*numbers):         # collect arguments
    return sum(numbers)

print(total(1, 2, 3))

first, *rest = [1, 2, 3]     # unpacking
print(rest)
```

---

## 5. Syntax and rules

```text
a * b
sequence * integer
integer * sequence
```

---

## 6. Parameters and return values

For sequences, the count must be an integer.

---

## 7. My practical examples

### Example 1: Line separator

```python
print("=" * 30)
```

### Example 2: Total price

```python
price = 49.5
qty = 4
print(price * qty)
```

### Example 3: Start a list of zeros

```python
scores = [0] * 5
print(scores)
```

### Example 4: Practice

Print a right-angled triangle of stars using `"*" * i` in a loop.

---

## 8. Common mistakes

### Mistake 1: `[[0] * 3] * 3`

The three inner lists are the same object. Use `[[0] * 3 for _ in range(3)]`.

### Mistake 2: `"a" * 2.5`

Raises `TypeError`; count must be an integer.

### Mistake 3: `"5" * "5"`

Raises `TypeError`.

---

## 9. Edge cases

### 1. Huge repeats use lots of memory

`"a" * 10**10` may crash.

### 2. `True * 3` is `3`

Booleans are numbers.

### 3. Matrix multiply uses `@`

Not `*`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arithmetic Operators | The group |
| Unpacking | `*rest` |
| *args | Collect extra arguments |
| List comprehension | Safer for nested lists |
| __mul__ / __rmul__ | Special methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can multiply numbers and repeat sequences.
- [ ] I can avoid the nested list trap.
- [ ] I know the other meanings of `*`.
