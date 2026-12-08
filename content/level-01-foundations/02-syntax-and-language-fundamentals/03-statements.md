---
title: "Statements"
type: python-concept
level: 1
topic: 2
tags: [statements]
---

## 1. What is it?

**A statement is a complete instruction that Python can run.**

Each of these lines is a statement:

```python
x = 10                 # assignment statement
print(x)               # expression statement (a call)
if x > 5:              # compound statement (begins a block)
    print("big")
import math            # import statement
```

Think of a statement as one sentence in a story. Each sentence tells the computer to do one thing.

---

## 2. Why does it exist?

A program is a list of statements run in order. Statements let you:

- Store data (assignment).
- Make decisions (`if`).
- Repeat work (`for`, `while`).
- Define reusable code (`def`, `class`).
- Leave or stop (`return`, `break`).

---

## 3. When should I use it?

You write statements all the time. It helps to know the two main kinds:

- **Simple statements** – fit on one line: `x = 1`, `pass`, `break`, `return`, `import`.
- **Compound statements** – contain other statements in a block: `if`, `for`, `while`, `def`, `class`, `try`, `with`.

---

## 4. How does it work?

Python runs statements **from top to bottom**, one at a time.

```python
a = 5          # 1st
b = 7          # 2nd
total = a + b  # 3rd
print(total)   # 4th
```

Output:

```text
12
```

### Common statement types

| Type | Example |
|---|---|
| Assignment | `name = "Asha"` |
| Augmented assignment | `count += 1` |
| Expression statement | `print("hi")` |
| `if` | `if x: ...` |
| `for` / `while` | loops |
| `def` / `class` | define functions / classes |
| `import` | load modules |
| `return`, `break`, `continue`, `pass` | control flow |
| `del`, `assert`, `raise` | other actions |

---

## 5. Syntax and rules

Rules:

1. One statement per line is the normal style.
2. A compound statement header ends with a colon and its body is indented.
3. A long statement can continue on the next line using brackets or a backslash.
4. Statements do not produce a value you can store (unlike expressions).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A sequence of statements

```python
price = 250
quantity = 3
total = price * quantity
print("Total:", total)
```

### Example 2: Compound statement

```python
for i in range(1, 4):
    square = i * i
    print(i, "squared is", square)
```

### Example 3: Statement vs expression

```python
x = 5 + 3     # statement; the right side (5 + 3) is an expression
```

### Example 4: Practice

List five different statement types and write one example of each.

---

## 8. Common mistakes

### Mistake 1: Confusing statements and expressions

An expression gives a value (`5 + 3`). A statement does an action (`x = 8`).

### Mistake 2: Trying to put a statement inside an expression

`y = (x = 5)` is invalid.

### Mistake 3: Forgetting that order matters

Using a variable before it is assigned gives `NameError`.

---

## 9. Edge cases

### 1. An expression can also be a statement

A lone `5 + 3` is allowed and does nothing useful in a script.

### 2. `pass` is a real statement

It does nothing and exists for empty blocks.

### 3. Walrus `:=` is an expression

It lets you assign inside an expression in newer versions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Expression | Code that produces a value |
| Simple statement | One-line action |
| Compound statement | Statement with a block |
| Assignment | Statement that binds a name to a value |
| Code Blocks | Group of statements |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name at least eight statement types.
- [ ] I can tell statements from expressions.
- [ ] I can write compound statements correctly.
