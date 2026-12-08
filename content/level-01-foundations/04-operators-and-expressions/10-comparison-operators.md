---
title: "Comparison Operators"
type: python-concept
level: 1
topic: 4
tags: [comparison-operators]
---

## 1. What is it?

**Comparison operators compare two values and return `True` or `False`.**

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `==` | Equal | `3 == 3` | `True` |
| `!=` | Not equal | `3 != 4` | `True` |
| `>` | Greater than | `5 > 2` | `True` |
| `<` | Less than | `5 < 2` | `False` |
| `>=` | Greater or equal | `5 >= 5` | `True` |
| `<=` | Less or equal | `4 <= 3` | `False` |

---

## 2. Why does it exist?

Programs make decisions by asking questions about data. Comparisons are the questions.

---

## 3. When should I use it?

Use them in `if`, `while`, `filter`, sorting keys and validation checks.

---

## 4. How does it work?

### Numbers

```python
age = 20
print(age >= 18)
print(age == 21)
```

### Strings (alphabetical order)

```python
print("apple" < "banana")     # True
print("a" == "A")             # False
print("Zebra" < "apple")      # True (capital letters come first)
```

### Lists and tuples (item by item)

```python
print([1, 2, 3] < [1, 2, 4])    # True
print((1, 5) > (1, 3))          # True
```

### Chaining

```python
x = 5
print(1 < x < 10)       # True
```

### Mixed types

```python
print(3 == 3.0)         # True
print(3 < "a")          # TypeError
```

### Equality vs identity

`==` checks **value**; `is` checks **same object**.

---

## 5. Syntax and rules

```text
a == b    a != b    a > b    a < b    a >= b    a <= b
```

---

## 6. Parameters and return values

Each returns a `bool` (unless a class defines something else).

---

## 7. My practical examples

### Example 1: Grade

```python
marks = 73
if marks >= 90:
    print("A")
elif marks >= 60:
    print("B")
else:
    print("C")
```

### Example 2: Sorting uses comparison

```python
words = ["pear", "Apple", "fig"]
print(sorted(words))
print(sorted(words, key=str.lower))
```

### Example 3: Range check

```python
temp = 25
print(20 <= temp <= 30)
```

### Example 4: Practice

Compare your age with three friends' ages and print who is oldest.

---

## 8. Common mistakes

### Mistake 1: Using `=` instead of `==`

`=` assigns.

### Mistake 2: Comparing floats with `==`

Use `math.isclose`.

### Mistake 3: Comparing unrelated types

`5 < "5"` raises `TypeError`.

---

## 9. Edge cases

### 1. `nan` comparisons are always False

Even `nan == nan`.

### 2. Strings compare by Unicode code points

Not by dictionary rules.

### 3. Comparison can be customised

With `__eq__`, `__lt__` etc.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Equal To (==) | Value equality |
| Identity Operators | `is` |
| Chained Comparisons | `a < b < c` |
| Logical Operators | Combine comparisons |
| functools.total_ordering | Helps define all comparisons |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all six operators.
- [ ] I can compare strings and lists.
- [ ] I can chain comparisons.
