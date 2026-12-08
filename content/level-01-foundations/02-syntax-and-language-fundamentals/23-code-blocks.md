---
title: "Code Blocks"
type: python-concept
level: 1
topic: 2
tags: [code-blocks]
---

## 1. What is it?

**A code block is a group of statements that belong together and run as one unit.**

In Python, a block is created by **indentation** after a line that ends with a colon.

```python
if score >= 50:
    print("Pass")          # these two lines
    print("Well done")     # form the block
```

---

## 2. Why does it exist?

Blocks tell Python **which statements** belong to an `if`, a loop, a function or a class. Without blocks, a program could not make decisions or repeat actions.

---

## 3. When should I use it?

Blocks are used by:

- `if` / `elif` / `else`
- `for` and `while`
- `def` (function bodies)
- `class` bodies
- `try` / `except` / `finally`
- `with`
- `match` / `case`

---

## 4. How does it work?

### Structure of a block

```text
header line ending with a colon:
    first statement in the block
    second statement in the block
statement after the block (back to the old indentation)
```

### Nested blocks

```python
for number in range(1, 4):
    if number % 2 == 0:
        print(number, "even")
    else:
        print(number, "odd")
print("finished")
```

Output:

```text
1 odd
2 even
3 odd
finished
```

### Blocks and variables

Unlike some languages, `if` and `for` blocks do **not** create a new scope for variables. Only functions, classes and modules do.

```python
for i in range(3):
    last = i

print(last)
```

Output:

```text
2
```

---

## 5. Syntax and rules

Rules:

1. The header ends with `:`.
2. The body is indented consistently (4 spaces).
3. The block ends when the indentation goes back.
4. A block must have at least one statement (`pass` can be used).
5. Related headers like `if` / `elif` / `else` line up at the same indentation.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function block

```python
def greet(name):
    message = "Hello, " + name
    return message

print(greet("Asha"))
```

### Example 2: try / except blocks

```python
try:
    number = int("abc")
except ValueError:
    print("That is not a number")
finally:
    print("Done")
```

Output:

```text
That is not a number
Done
```

### Example 3: while block

```python
count = 3
while count > 0:
    print(count)
    count -= 1
```

Output:

```text
3
2
1
```

### Example 4: Practice

Write a program with a function that contains a loop which contains an `if`. Mark each block on paper.

---

## 8. Common mistakes

### Mistake 1: Wrong indentation inside a block

Causes `IndentationError`.

### Mistake 2: Forgetting the colon

The block cannot start without it.

### Mistake 3: Assuming blocks have their own variable scope

Variables made in an `if` or `for` block remain available after it.

---

## 9. Edge cases

### 1. Empty block

Use `pass` (or `...`) as a placeholder.

### 2. `else` after loops

`for ... else` runs the else block when the loop was not stopped by `break`.

### 3. One-line blocks

`if x: print(x)` is allowed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Indentation | How blocks are shown |
| Compound statement | A statement that owns a block |
| pass | Placeholder for an empty block |
| Scope | Where names are visible |
| Colon | Starts a block |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build nested blocks.
- [ ] I can use `pass` for placeholders.
- [ ] I know blocks do not create new variable scopes (except functions/classes).
