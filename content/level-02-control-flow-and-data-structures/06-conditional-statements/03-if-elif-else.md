---
title: "if-elif-else"
type: python-concept
level: 2
topic: 6
tags: [if-elif-else]
---

## 1. What is it?

**`if-elif-else` chooses one block out of many. Python checks the conditions from top to bottom and runs the first true one.**

```python
marks = 72
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 60:
    print("C")
else:
    print("Fail")
```

Output:

```text
C
```

---

## 2. Why does it exist?

Some decisions have more than two outcomes: grades, ticket prices, menu choices. `elif` ("else if") lets you list them clearly.

---

## 3. When should I use it?

Use it when conditions are **mutually exclusive** choices (only one should happen).

---

## 4. How does it work?

Steps:

1. Test the `if` condition. If true, run it and **skip the rest**.
2. Otherwise test the first `elif`, then the next, and so on.
3. If none is true, run `else` (if present).

Order matters:

```python
marks = 95
if marks >= 60:
    print("C")          # runs first! Wrong grade
elif marks >= 90:
    print("A")
```

Put the most specific (strictest) test first.

Only one block runs, even if several conditions are true.

---

## 5. Syntax and rules

```text
if condition1:
    block1
elif condition2:
    block2
elif condition3:
    block3
else:
    block_else
```

You can have any number of `elif`s. `else` is optional and must be last.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Day type

```python
day = "Sat"
if day in ("Sat", "Sun"):
    print("Weekend")
elif day == "Fri":
    print("Almost weekend")
else:
    print("Weekday")
```

### Example 2: Ticket price

```python
age = 10
if age < 5:
    price = 0
elif age < 18:
    price = 50
elif age < 60:
    price = 100
else:
    price = 70
print(price)
```

Output:

```text
50
```

### Example 3: Menu

```python
choice = "2"
if choice == "1":
    print("Start")
elif choice == "2":
    print("Settings")
else:
    print("Invalid")
```

### Example 4: Practice

Write a program that prints "Cold", "Warm" or "Hot" from a temperature.

---

## 8. Common mistakes

### Mistake 1: Wrong order of conditions

A broad test placed first hides later ones.

### Mistake 2: Using `else if`

Python spells it `elif`.

### Mistake 3: Using separate `if`s

Several blocks may run.

---

## 9. Edge cases

### 1. Only one block runs

Even if later conditions are also true.

### 2. `else` is optional

With no `else`, nothing may run.

### 3. Long chains

Consider a dictionary or `match` for many exact values.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if-else | Two branches |
| match-case | Pattern-based branching |
| Multiple Conditions | Combine with and/or |
| Dictionary dispatch | Alternative for many choices |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write grade-style chains.
- [ ] I order conditions correctly.
