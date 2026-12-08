---
title: "Greater Than or Equal To (>=)"
type: python-operator
level: 1
topic: 4
tags: [greater-than-or-equal-to]
---

## 1. What is it?

**`>=` (greater than or equal to) checks whether the left value is bigger than or the same as the right value.**

```python
print(5 >= 5)     # True
print(6 >= 5)     # True
print(4 >= 5)     # False
```

---

## 2. Why does it exist?

Many rules include the boundary: "18 or older," "at least 40 marks."

---

## 3. When should I use it?

Use it when the limit itself should be accepted.

---

## 4. How does it work?

### Examples

```python
age = 18
print(age >= 18)             # True

print("b" >= "a")            # True
print([1, 2] >= [1, 2])      # True
print({1, 2, 3} >= {1, 2})   # True (superset or equal)
```

### Equivalent form

`a >= b` is the same as `a > b or a == b` for normal numbers.

### Boundary testing tip

Always test **below**, **at** and **above** the boundary:

```python
for age in (17, 18, 19):
    print(age, age >= 18)
```

Output:

```text
17 False
18 True
19 True
```

---

## 5. Syntax and rules

```text
a >= b
```

Uses `a.__ge__(b)`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Pass mark

```python
marks = 40
print("Pass" if marks >= 40 else "Fail")
```

### Example 2: Free delivery

```python
cart = 500
print("Free delivery" if cart >= 500 else "Pay delivery")
```

### Example 3: Minimum length

```python
password = "abc12345"
print(len(password) >= 8)
```

### Example 4: Practice

Write a function that returns the grade A for 90 or more, B for 75 or more, and C otherwise.

---

## 8. Common mistakes

### Mistake 1: Writing `=>`

Not valid. The correct form is `>=`.

### Mistake 2: Using `>` when the boundary should count

Leads to off-by-one bugs.

### Mistake 3: Writing `> =` with a space

Syntax error.

---

## 9. Edge cases

### 1. `nan >= nan` is False

Even though it looks equal.

### 2. For sets it means superset or equal

Not numeric order.

### 3. Floats at boundaries

`0.1 + 0.2 >= 0.3` is True, but `0.3 >= 0.1 + 0.2` is False.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| > Greater Than | Without equality |
| <= Less or Equal | Opposite direction |
| == Equal To | Part of the check |
| __ge__ | Special method |
| Boundary testing | Checking edge values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between `>` and `>=`.
- [ ] I can test boundary cases.
- [ ] I know the float boundary risk.
