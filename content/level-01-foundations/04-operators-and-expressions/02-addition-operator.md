---
title: "Addition Operator (+)"
type: python-operator
level: 1
topic: 4
tags: [addition-operator]
---

## 1. What is it?

**The `+` operator adds numbers and also joins text, lists and tuples.**

```python
print(3 + 4)
print("Py" + "thon")
print([1, 2] + [3])
```

Output:

```text
7
Python
[1, 2, 3]
```

---

## 2. Why does it exist?

One symbol with a natural meaning for different types: add for numbers, join for sequences.

---

## 3. When should I use it?

Use `+` to add numbers, combine strings (small cases), or join lists/tuples into a new one.

---

## 4. How does it work?

### Numbers

```python
print(5 + 2)        # 7
print(5 + 2.5)      # 7.5
print(1 + 2j)       # (1+2j)
```

### Sequences (same type only)

```python
print("a" + "b")
print((1, 2) + (3,))
print([1] + [2])
```

### Mixing types fails

```python
print("Age: " + 20)   # TypeError
print("Age: " + str(20))
```

### Unary plus

```python
x = 5
print(+x)    # 5
```

### How it works inside

`a + b` calls `a.__add__(b)`. If that is not supported, Python tries `b.__radd__(a)`.

---

## 5. Syntax and rules

```text
a + b
+a
```

---

## 6. Parameters and return values

Returns a new object. The operands are not changed.

---

## 7. My practical examples

### Example 1: Total

```python
print(120 + 80 + 50)
```

### Example 2: Build a sentence

```python
first = "Asha"
last = "Rao"
print(first + " " + last)
```

### Example 3: Merge lists

```python
a = [1, 2]
b = [3, 4]
c = a + b
print(c, a)
```

Output:

```text
[1, 2, 3, 4] [1, 2]
```

### Example 4: Practice

Join three lists into one without changing the originals.

---

## 8. Common mistakes

### Mistake 1: Mixing text and numbers

Convert with `str()` or use an f-string.

### Mistake 2: Using `+` in loops to build big strings

Use `"".join()`.

### Mistake 3: Expecting `+` to change a list in place

It makes a new list; use `.extend()` to change in place.

---

## 9. Edge cases

### 1. Float rounding

`0.1 + 0.2` is `0.30000000000000004`.

### 2. `bool` counts as int

`True + True` is `2`.

### 3. Different sequence types do not mix

`[1] + (2,)` raises `TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arithmetic Operators | The group |
| Augmented Assignment | `+=` |
| str.join() | Efficient text joining |
| __add__ / __radd__ | Special methods |
| Operator Overloading | Custom `+` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `+` with numbers, strings and lists.
- [ ] I can avoid TypeErrors.
- [ ] I know `__add__` and `__radd__`.
