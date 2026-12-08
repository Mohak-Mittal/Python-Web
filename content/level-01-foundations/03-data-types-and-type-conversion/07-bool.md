---
title: "bool"
type: python-concept
level: 1
topic: 3
tags: [bool]
---

## 1. What is it?

**`bool` is the data type with only two values: `True` and `False`.**

Booleans represent yes/no answers.

```python
is_raining = True
has_ticket = False
print(5 > 3)
```

Output:

```text
True
```

`bool` is a subclass of `int`: `True` behaves like `1` and `False` like `0`.

---

## 2. Why does it exist?

Programs make decisions. Every `if` and `while` needs a yes/no answer, and booleans provide it.

---

## 3. When should I use it?

Use booleans for:

- Conditions (`if x > 5`).
- Flags (`is_active`, `found`).
- Results of comparisons and tests.

---

## 4. How does it work?

### Comparison gives booleans

```python
age = 20
print(age >= 18)
print(age == 21)
```

Output:

```text
True
False
```

### Logical operators

| Expression | Result |
|---|---|
| `True and False` | `False` |
| `True or False` | `True` |
| `not True` | `False` |

### Booleans behave like numbers

```python
print(True + True)      # 2
print(False * 10)       # 0
print(sum([True, False, True]))   # 2
```

This is handy for counting: `sum(x > 5 for x in numbers)` counts how many are above 5.

### Converting to bool

```python
print(bool(0))        # False
print(bool(5))        # True
print(bool(""))       # False
print(bool("a"))      # True
print(bool([]))       # False
```

---

## 5. Syntax and rules

Rules:

1. Only `True` and `False`, with capital first letters.
2. `bool(x)` converts any value using its truth value.
3. Use `is True` rarely. Just write `if flag:`.

---

## 6. Parameters and return values

`bool(x)` returns `True` or `False`. It follows the rules in the Truthy and Falsy notes.

---

## 7. My practical examples

### Example 1: Flag

```python
found = False
for n in [3, 7, 9]:
    if n == 7:
        found = True
print(found)
```

### Example 2: Counting with booleans

```python
marks = [35, 62, 48, 90, 41]
passed = sum(m >= 40 for m in marks)
print(passed)
```

Output:

```text
4
```

### Example 3: Combining conditions

```python
age = 25
has_id = True
print(age >= 18 and has_id)
```

### Example 4: Practice

Write a function `is_leap(year)` that returns a boolean.

---

## 8. Common mistakes

### Mistake 1: Writing `true` or `false`

They are not defined. Use `True` and `False`.

### Mistake 2: Writing `if x == True:`

Just write `if x:`.

### Mistake 3: Thinking the string `"False"` is false

Any non-empty string is truthy.

---

## 9. Edge cases

### 1. `True == 1` is `True`

And `{True: "a", 1: "b"}` has only one key.

### 2. Booleans are singletons

There is only one `True` object and one `False` object.

### 3. `isinstance(True, int)` is `True`

Because `bool` inherits from `int`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Truthy Values | Values that count as True |
| Falsy Values | Values that count as False |
| Logical Operators | `and`, `or`, `not` |
| Comparison Operators | Produce booleans |
| Boolean Evaluation | How Python decides truth |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use booleans in conditions.
- [ ] I can convert values with `bool()`.
- [ ] I understand booleans are integers underneath.
