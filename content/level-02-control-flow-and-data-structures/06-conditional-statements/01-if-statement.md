---
title: "if Statement"
type: python-concept
level: 2
topic: 6
tags: [if-statement]
---

## 1. What is it?

**The `if` statement runs a block of code only when a condition is true.**

```python
age = 20
if age >= 18:
    print("You can vote")
```

Output:

```text
You can vote
```

If the condition is false, Python skips the block and moves on.

---

## 2. Why does it exist?

Programs must make decisions. Without `if`, every line would run every time, no matter what the data is.

---

## 3. When should I use it?

Use `if` whenever an action depends on a condition: checking input, handling special cases, validating data, or reacting to errors.

---

## 4. How does it work?

Python follows these steps:

1. Evaluate the condition (any expression).
2. Treat the result as true or false (see truthiness).
3. If true, run the indented block. If false, skip it.

```python
score = 35
if score < 40:
    print("Need more practice")
print("Done")          # always runs (not indented)
```

Output:

```text
Need more practice
Done
```

The condition does not have to be a comparison:

```python
name = "Asha"
if name:                 # non-empty string is true
    print("Hello,", name)
```

---

## 5. Syntax and rules

```text
if condition:
    statements
```

1. A colon `:` ends the `if` line.
2. The block is indented (4 spaces).
3. No brackets are needed around the condition.
4. The block needs at least one statement (`pass` if empty).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Positive number

```python
n = 7
if n > 0:
    print(n, "is positive")
```

### Example 2: Several lines in the block

```python
temp = 38
if temp > 37:
    print("Fever")
    print("Rest and drink water")
```

### Example 3: Check a list

```python
items = ["pen"]
if items:
    print("Cart has", len(items), "item(s)")
```

### Example 4: Practice

Ask for a number and print "even" only if it is even.

---

## 8. Common mistakes

### Mistake 1: Forgetting the colon

`if x > 3` gives `SyntaxError`.

### Mistake 2: Wrong indentation

Lines not indented are outside the block.

### Mistake 3: Using `=` instead of `==`

`if x = 5:` is a syntax error. Use `==`.

### Mistake 4: Writing `if x == True:`

Just write `if x:`.

---

## 9. Edge cases

### 1. Empty block

Use `pass` as a placeholder.

### 2. One-line form

`if x: print(x)` works but is less readable.

### 3. Zero and empty values are false

`if 0:` and `if []:` do not run.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if-else | Adds an alternative |
| Truth-Value Testing | What counts as true |
| Comparison Operators | Build conditions |
| Indentation | Defines the block |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write correct `if` statements.
- [ ] I can use truthiness in conditions.
