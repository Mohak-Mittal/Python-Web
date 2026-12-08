---
title: "Type Casting"
type: python-concept
level: 1
topic: 3
tags: [type-casting]
---

## 1. What is it?

**Type casting is another name for explicit type conversion: forcing a value into a different type.**

In languages like C or Java, "casting" looks like `(int) 3.7`. Python has no special cast syntax. Instead you **call the type** like a function:

```python
x = int(3.7)
print(x)
```

Output:

```text
3
```

---

## 2. Why does it exist?

Programmers coming from other languages search for "casting." This note connects that word to what Python does: it creates a **new object** of the wanted type by calling the type's constructor.

---

## 3. When should I use it?

Use casting when you need data in a particular type, such as:

- Text to number for maths.
- Number to text for display.
- List to set to remove duplicates.
- Float to int for indexes.

---

## 4. How does it work?

### Casting = calling the type

```python
int("10")
float(3)
str(3.5)
list((1, 2))
```

Each call builds a **new** object.

### Casting does not change the original

```python
a = "123"
b = int(a)
print(type(a).__name__, type(b).__name__)
```

Output:

```text
str int
```

### Casting rules by type

| From → To | Works? | Note |
|---|---|---|
| `float` → `int` | Yes | Drops the decimal part |
| `str` → `int` | If text looks like an int | `"12"` yes, `"1.2"` no |
| `str` → `float` | If it looks like a number | `"1.5"` yes |
| `int` → `str` | Always | |
| `list` → `set` | If items are hashable | Removes duplicates |
| `str` → `list` | Yes | Characters become items |
| `dict` → `list` | Yes | Gives the keys |

### Rounding vs casting

```python
print(int(2.7))        # 2    (cut)
print(round(2.7))      # 3    (nearest)
import math
print(math.floor(2.7)) # 2
print(math.ceil(2.1))  # 3
```

---

## 5. Syntax and rules

```text
int(x)    float(x)    str(x)    bool(x)    list(x)    tuple(x)    set(x)    dict(x)
```

Python does not have `(int)x`. Always use the function-call form.

---

## 6. Parameters and return values

See the Explicit Type Conversion note for the full parameter table.

---

## 7. My practical examples

### Example 1: Float to index

```python
items = ["a", "b", "c", "d"]
middle = len(items) / 2        # 2.0
print(items[int(middle)])
```

Output:

```text
c
```

### Example 2: Casting a dictionary

```python
d = {"x": 1, "y": 2}
print(list(d))
print(list(d.values()))
```

### Example 3: Casting in a list comprehension

```python
nums = [int(s) for s in "4 8 15".split()]
print(nums)
```

Output:

```text
[4, 8, 15]
```

### Example 4: Practice

Take the text `"3.7"` and show three ways to turn it into the integers 3 and 4.

---

## 8. Common mistakes

### Mistake 1: Writing C-style casts

`(int)x` is a syntax error in Python.

### Mistake 2: Expecting `int()` to round

It cuts. Use `round()`.

### Mistake 3: Casting unsupported kinds

`int([1])` raises `TypeError`.

---

## 9. Edge cases

### 1. Information can be lost

Casting float to int removes decimals.

### 2. Casting subclasses

`bool` can be cast to `int` and back, but `int(2)` to `bool` gives `True`, not 2.

### 3. Custom classes can define casting

with `__int__`, `__float__`, `__str__` and `__bool__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Explicit Type Conversion | Same idea |
| Implicit Type Conversion | Automatic version |
| round() / math.floor() / math.ceil() | Ways to go from float to int |
| Constructor | The type called like a function |
| __int__ / __float__ | Methods that classes can define |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can cast between common types.
- [ ] I understand casting builds a new object.
- [ ] I can choose between int(), round(), floor() and ceil().
