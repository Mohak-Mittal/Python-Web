---
title: "Indentation"
type: python-concept
level: 1
topic: 2
tags: [indentation]
---

## 1. What is it?

**Indentation means the spaces at the beginning of a line. In Python, indentation shows which lines belong together in a block.**

Other languages use curly braces `{ }` for blocks. Python uses indentation instead.

```python
if 5 > 3:
    print("Five is greater")    # inside the if block
    print("Still inside")       # also inside
print("Outside the block")      # no indentation, so outside
```

Output:

```text
Five is greater
Still inside
Outside the block
```

---

## 2. Why does it exist?

Python's creator wanted code that always looks organised. Because indentation is **required**, all Python programs have a similar clean shape. You can read the structure at a glance.

---

## 3. When should I use it?

You must indent after any line that ends with a colon `:`, such as:

- `if`, `elif`, `else`
- `for`, `while`
- `def`, `class`
- `try`, `except`, `finally`, `with`
- `match`, `case`

---

## 4. How does it work?

### Step by step

1. A line ends with `:`.
2. The next lines are indented with the same number of spaces.
3. The block ends when a line returns to the older indentation.

```python
for number in range(3):
    print("Number", number)
    if number == 1:
        print("  one!")
print("Done")
```

Output:

```text
Number 0
Number 1
  one!
Number 2
Done
```

### Levels of indentation

```text
for ...:                 level 0
    if ...:              level 1
        print(...)       level 2
```

Each level adds 4 spaces (PEP 8 recommendation).

---

## 5. Syntax and rules

Rules:

1. Use **4 spaces** per level (the standard).
2. Do not mix tabs and spaces.
3. Every line in the same block must have exactly the same indentation.
4. A block needs at least one statement. If you have nothing to write yet, use `pass`.

```python
def todo():
    pass
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: if / else

```python
temperature = 31

if temperature > 30:
    print("Hot")
else:
    print("Pleasant")
```

### Example 2: Nested blocks

```python
for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()
```

Output:

```text
1 2 3 
2 4 6 
3 6 9 
```

### Example 3: Empty block with pass

```python
class Placeholder:
    pass
```

### Example 4: Practice

Write a program with a `for` loop containing an `if`, and an `else` attached to the `if`. Check every indentation level.

---

## 8. Common mistakes

### Mistake 1: Wrong number of spaces

Lines in one block must line up exactly, or you get `IndentationError`.

### Mistake 2: Mixing tabs and spaces

Looks the same on screen but Python treats them differently. Use spaces only.

### Mistake 3: Forgetting to indent after a colon

`IndentationError: expected an indented block`.

### Mistake 4: Indenting a line that should not be indented

`IndentationError: unexpected indent`.

---

## 9. Edge cases

### 1. Blank lines and comments do not affect indentation

They can be anywhere.

### 2. Inside brackets, indentation is free

Lines inside `()`, `[]` or `{}` can be indented any way you like.

### 3. One-line blocks

`if x: print(x)` is allowed but usually less readable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Code Blocks | Groups of statements that run together |
| IndentationError | Error for wrong indentation |
| pass | A do-nothing statement for empty blocks |
| PEP 8 | Style guide recommending 4 spaces |
| Colon | Starts a block |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can indent nested blocks correctly.
- [ ] I never mix tabs and spaces.
- [ ] I can fix an IndentationError.
