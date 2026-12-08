---
title: "Explicit Type Conversion"
type: python-concept
level: 1
topic: 3
tags: [explicit-type-conversion]
---

## 1. What is it?

**Explicit type conversion is when you deliberately change a value from one type to another using a function.**

```python
age_text = "25"
age_number = int(age_text)
print(age_number + 5)
```

Output:

```text
30
```

You told Python exactly what to do: turn this string into an integer.

---

## 2. Why does it exist?

Python will not guess when types differ too much. Data from `input()`, files and the web is mostly text, so you must convert it before calculating.

---

## 3. When should I use it?

Use explicit conversion to:

- Turn user input into numbers.
- Build messages with numbers (`str(5)`).
- Change collections (`list("abc")`, `set([1, 1, 2])`).
- Round or truncate numbers.

---

## 4. How does it work?

### The main conversion functions

| Function | Converts to | Example |
|---|---|---|
| `int(x)` | integer | `int("42")` → `42` |
| `float(x)` | float | `float("3.5")` → `3.5` |
| `str(x)` | text | `str(99)` → `"99"` |
| `bool(x)` | boolean | `bool(0)` → `False` |
| `list(x)` | list | `list("abc")` → `['a','b','c']` |
| `tuple(x)` | tuple | `tuple([1,2])` → `(1, 2)` |
| `set(x)` | set | `set([1,1,2])` → `{1, 2}` |
| `dict(x)` | dictionary | `dict([("a",1)])` → `{'a': 1}` |
| `complex(a,b)` | complex | `complex(1,2)` → `(1+2j)` |
| `chr(n)` / `ord(c)` | char / number | `chr(65)` → `"A"` |

### Safe conversion

```python
text = "abc"
try:
    number = int(text)
except ValueError:
    print("Not a valid number")
```

### Numbers in other bases

```python
print(int("ff", 16))     # 255
print(bin(10))           # '0b1010'
print(hex(255))          # '0xff'
print(oct(8))            # '0o10'
```

---

## 5. Syntax and rules

```text
target_type(value)
```

Rules:

1. A failed conversion raises `ValueError` (wrong content) or `TypeError` (wrong kind).
2. `int()` of a float cuts off decimals.
3. `int("3.5")` fails; use `int(float("3.5"))`.
4. Conversion makes a **new** object. The original is unchanged.

---

## 6. Parameters and return values

| Call | Result | Note |
|---|---|---|
| `int(3.99)` | `3` | Truncates |
| `int("  7 ")` | `7` | Spaces are allowed |
| `float("1e2")` | `100.0` | |
| `str([1, 2])` | `"[1, 2]"` | Text form |
| `bool("False")` | `True` | Non-empty text |

---

## 7. My practical examples

### Example 1: Add two numbers from input

```python
a = int(input("First: "))
b = int(input("Second: "))
print("Sum:", a + b)
```

### Example 2: Safe conversion function

```python
def to_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default

print(to_int("12"))
print(to_int("abc"))
```

Output:

```text
12
0
```

### Example 3: Collections

```python
letters = list("hello")
unique = set(letters)
back = "".join(sorted(unique))
print(letters, back)
```

### Example 4: Practice

Convert a list of strings `["1", "2", "3"]` into integers using a list comprehension and print their sum.

---

## 8. Common mistakes

### Mistake 1: Not converting input

`input()` always returns a string.

### Mistake 2: `int("2.5")`

Fails. Convert through float first.

### Mistake 3: `bool("False")`

Any non-empty string is `True`.

### Mistake 4: Forgetting conversion makes a new value

`int(x)` alone does not change `x`.

---

## 9. Edge cases

### 1. `float("nan")` and `float("inf")` are valid

They parse from text.

### 2. `int(True)` is 1

And `str(True)` is `"True"`.

### 3. `list(5)` fails

Only iterables can be converted to lists.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Implicit Type Conversion | Done automatically |
| Type Casting | Another term for this |
| ValueError | Right type, wrong content |
| int() / float() / str() | Main conversion functions |
| Input and Output | Where conversion is most needed |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can convert between all basic types.
- [ ] I can handle failed conversions with try/except.
- [ ] I can convert numbers between bases.
