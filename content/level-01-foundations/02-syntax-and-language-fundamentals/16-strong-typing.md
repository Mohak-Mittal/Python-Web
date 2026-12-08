---
title: "Strong Typing"
type: python-concept
level: 1
topic: 2
tags: [strong-typing]
---

## 1. What is it?

**Strong typing means Python will not silently mix incompatible types. If you try, it raises an error instead of guessing.**

```python
print(5 + "5")
```

This raises:

```text
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

Python refuses to guess whether you meant `10` or `"55"`.

Do not confuse strong typing with *static* typing. Python is **dynamically typed** and **strongly typed**.

---

## 2. Why does it exist?

Strong typing catches mistakes early and avoids surprising results. In some languages `5 + "5"` quietly gives `"55"` or `10`, which can hide bugs.

---

## 3. When should I use it?

You meet strong typing whenever you:

- Combine numbers and text.
- Read input (always a string) and need to calculate.
- Get a `TypeError` and need to fix it by converting explicitly.

---

## 4. How does it work?

### Python does not mix unrelated types

```python
age = 20
message = "Age: " + age       # TypeError
```

### You must convert explicitly

```python
age = 20
message = "Age: " + str(age)
print(message)
```

Output:

```text
Age: 20
```

### Some safe conversions are automatic

Numbers of different kinds can be mixed because the meaning is clear.

```python
print(3 + 2.5)      # int + float -> float
print(True + 1)     # bool behaves like int
```

Output:

```text
5.5
2
```

### Comparison table

| | Static | Dynamic |
|---|---|---|
| **Strong** | Java (mostly) | **Python** |
| **Weak** | C (loose conversions) | JavaScript (`"5" + 5` is `"55"`) |

---

## 5. Syntax and rules

Rules:

1. Use `int()`, `float()`, `str()`, `bool()` to convert explicitly.
2. Expect `TypeError` when types do not fit an operation.
3. Use `isinstance()` to test types before an operation if needed.

---

## 6. Parameters and return values

| Conversion | Example | Result |
|---|---|---|
| `int("12")` | text to integer | `12` |
| `float("2.5")` | text to float | `2.5` |
| `str(99)` | number to text | `"99"` |

---

## 7. My practical examples

### Example 1: Fix a TypeError

```python
price = 50
print("Price is " + str(price))
```

### Example 2: Using an f-string

```python
price = 50
print(f"Price is {price}")
```

### Example 3: Converting input

```python
text = "30"
number = int(text)
print(number + 5)
```

Output:

```text
35
```

### Example 4: Practice

Take two strings holding numbers, convert them and print their sum.

---

## 8. Common mistakes

### Mistake 1: Mixing `str` and `int` with `+`

Convert with `str()` or use an f-string.

### Mistake 2: Forgetting that `input()` returns text

`input()` gives `"5"`, not `5`.

### Mistake 3: Confusing strong with static

Python checks types at run time, not at compile time.

---

## 9. Edge cases

### 1. `bool` is a kind of `int`

`True + True` is `2`.

### 2. `"3" * 3` is allowed

It repeats the string: `"333"`. This is a defined operation, not mixing types.

### 3. Failed conversion

`int("abc")` raises `ValueError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dynamic Typing | Types decided at run time |
| Type Conversion | Changing from one type to another |
| TypeError | Error for wrong types |
| ValueError | Right type, wrong value |
| f-string | Easy way to mix text and values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain strong vs weak and static vs dynamic.
- [ ] I can fix common TypeErrors.
- [ ] I can convert input to numbers.
