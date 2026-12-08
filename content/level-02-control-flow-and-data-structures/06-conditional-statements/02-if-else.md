---
title: "if-else"
type: python-concept
level: 2
topic: 6
tags: [if-else]
---

## 1. What is it?

**`if-else` runs one block when the condition is true and a different block when it is false.**

```python
age = 15
if age >= 18:
    print("Adult")
else:
    print("Minor")
```

Output:

```text
Minor
```

Exactly one of the two blocks runs.

---

## 2. Why does it exist?

Many decisions have two outcomes: pass or fail, open or closed. `else` gives the "otherwise" path.

---

## 3. When should I use it?

Use `if-else` when you must always do something in both cases: show a success or error message, choose between two values, or branch on a yes/no answer.

---

## 4. How does it work?

```text
condition true?  --yes-->  run if-block
       |
       no
       |
       v
   run else-block
```

```python
number = 8
if number % 2 == 0:
    print("even")
else:
    print("odd")
```

Output:

```text
even
```

`else` has no condition. It catches everything the `if` did not.

---

## 5. Syntax and rules

```text
if condition:
    block_a
else:
    block_b
```

`else` must line up with its `if` and also ends with a colon.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Login

```python
password = "python"
if password == "python":
    print("Access granted")
else:
    print("Wrong password")
```

### Example 2: Discount

```python
total = 1200
if total >= 1000:
    total = total * 0.9
else:
    total = total + 50
print(total)
```

Output:

```text
1080.0
```

### Example 3: Max of two

```python
a, b = 4, 9
if a > b:
    print(a)
else:
    print(b)
```

### Example 4: Practice

Read an age and print whether the person can drive (18 or more).

---

## 8. Common mistakes

### Mistake 1: Adding a condition to `else`

`else x > 3:` is invalid. Use `elif`.

### Mistake 2: Misaligned `else`

It must match the indentation of `if`.

### Mistake 3: Using `if` twice instead of `else`

Two separate `if`s may both run.

---

## 9. Edge cases

### 1. `else` belongs to the nearest `if`

Watch nested blocks.

### 2. Conditional expression

Short form: `a if cond else b`.

### 3. Do not repeat the opposite test

`else` already means 'not the condition'.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if Statement | Single branch |
| if-elif-else | Many branches |
| Conditional Expressions | One-line form |
| Nested Conditions | `if` inside `if` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write two-way decisions.
- [ ] I never put a condition after `else`.
