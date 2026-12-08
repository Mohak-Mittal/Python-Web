---
title: "Falsy Values"
type: python-concept
level: 1
topic: 3
tags: [falsy-values]
---

## 1. What is it?

**Falsy values are values that count as `False` when Python needs a yes/no answer.**

The complete list of built-in falsy values:

| Value | Type |
|---|---|
| `False` | bool |
| `None` | NoneType |
| `0` | int |
| `0.0` | float |
| `0j` | complex |
| `""` | empty string |
| `[]` | empty list |
| `()` | empty tuple |
| `{}` | empty dict |
| `set()` | empty set |
| `range(0)` | empty range |
| `b""` | empty bytes |

Everything else is truthy (unless a class says otherwise).

---

## 2. Why does it exist?

Because "nothing" and "zero" naturally mean "no," Python treats them as false. This lets you test for "empty" quickly.

---

## 3. When should I use it?

Use falsy tests to check:

- A list or string is empty.
- A number is zero.
- A value is `None`.

---

## 4. How does it work?

### Check each one

```python
for value in [False, None, 0, 0.0, "", [], (), {}, set()]:
    print(repr(value), bool(value))
```

Output:

```text
False False
None False
0 False
0.0 False
'' False
[] False
() False
{} False
set() False
```

### Typical code

```python
results = []

if not results:
    print("No results found")
```

### A common mix-up

```python
count = 0
if not count:
    print("count is zero")      # this prints
```

If `0` is a **valid** value, check with `is None` instead:

```python
count = 0
if count is None:
    print("not set")
else:
    print("set to", count)
```

### Custom classes

A class is falsy when `__bool__()` returns `False`, or when `__len__()` returns `0` and no `__bool__` exists.

---

## 5. Syntax and rules

```python
if not value:
    ...
```

Remember `not` returns a real `True` or `False`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Skip empty lines

```python
lines = ["hello", "", "world", ""]
for line in lines:
    if not line:
        continue
    print(line)
```

### Example 2: Default using `or`

```python
user_input = ""
name = user_input or "Anonymous"
print(name)
```

### Example 3: Problem with zero

```python
def describe(score=None):
    if not score:            # wrong when score is 0
        return "no score"
    return f"score {score}"

print(describe(0))
```

Output:

```text
no score
```

A better version uses `if score is None:`.

### Example 4: Practice

Write a function that returns `"empty"` for any falsy input and `"has data"` otherwise, then test it with 12 values.

---

## 8. Common mistakes

### Mistake 1: Treating `0` and `None` as the same

Sometimes `0` is a real answer.

### Mistake 2: Using `== False`

`0 == False` is `True`, but `"" == False` is `False`, which is confusing. Use `not value` to test for falsiness.

### Mistake 3: Forgetting empty containers are falsy

`if my_list:` is the Python way to test for content.

---

## 9. Edge cases

### 1. `0.0` and `-0.0` are both falsy

`float("nan")` is truthy.

### 2. `Decimal("0")` and `Fraction(0)` are falsy

Numeric types treat zero as false.

### 3. `datetime.time(0, 0)` used to be falsy

Older Python versions treated midnight as false. This was removed in Python 3.5.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Truthy Values | The opposite |
| None | Falsy and means no value |
| bool() | Shows truth value |
| Short-circuit evaluation | Uses falsy checks |
| Empty collection | Always falsy |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recite the falsy values.
- [ ] I can avoid the zero-vs-None trap.
- [ ] I use `if not items:` for empty checks.
