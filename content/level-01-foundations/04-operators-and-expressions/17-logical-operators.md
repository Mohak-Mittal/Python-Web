---
title: "Logical Operators"
type: python-concept
level: 1
topic: 4
tags: [logical-operators]
---

## 1. What is it?

**Logical operators combine or reverse true/false conditions. Python has three: `and`, `or`, `not`.**

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `and` | Both must be true | `True and False` | `False` |
| `or` | At least one is true | `True or False` | `True` |
| `not` | Reverse the result | `not True` | `False` |

---

## 2. Why does it exist?

Real decisions often depend on several facts: "age is 18 or more **and** has an ID." Logical operators join these facts into one decision.

---

## 3. When should I use it?

Use them in `if`, `while` and filter conditions to combine comparisons.

---

## 4. How does it work?

### Truth tables

| A | B | A and B | A or B |
|---|---|---|---|
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

### Combined conditions

```python
age = 25
has_id = True

if age >= 18 and has_id:
    print("Entry allowed")
```

### With `not`

```python
is_banned = False
if not is_banned:
    print("Welcome")
```

### They return operands, not only booleans

```python
print("hi" and 5)      # 5
print("" or "empty")   # empty
```

### Order of operators

`not` first, then `and`, then `or`. Use brackets to be clear:

```python
print(True or False and False)      # True
print((True or False) and False)    # False
```

---

## 5. Syntax and rules

```text
a and b
a or b
not a
```

---

## 6. Parameters and return values

`and` / `or` return one of their operands; `not` returns `True` or `False`.

---

## 7. My practical examples

### Example 1: Leap year

```python
year = 2024
leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
print(leap)
```

### Example 2: Valid username

```python
name = "asha"
print(3 <= len(name) <= 10 and name.isalpha())
```

### Example 3: Weekend

```python
day = "Sat"
print(day == "Sat" or day == "Sun")
```

### Example 4: Practice

Write a condition that is true when a number is positive and even.

---

## 8. Common mistakes

### Mistake 1: Using `&&`, `||`, `!`

Not Python. Use words.

### Mistake 2: `x == 1 or 2`

Always truthy. Write `x == 1 or x == 2` or `x in (1, 2)`.

### Mistake 3: Forgetting brackets

`and` binds tighter than `or`.

---

## 9. Edge cases

### 1. Short-circuit

The right side may not run.

### 2. `and`/`or` can return non-boolean values

Wrap in `bool()` if you need a bool.

### 3. Bitwise `&`, `|` are different

They do not short-circuit.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| and / or / not | Individual notes |
| Short-Circuit Evaluation | Early stop |
| Bitwise Operators | Different job |
| Boolean Evaluation | Truth rules |
| Operator Precedence | Order of evaluation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write combined conditions.
- [ ] I can read truth tables.
- [ ] I use brackets for clarity.
