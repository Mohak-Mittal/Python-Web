---
title: "Comments"
type: python-concept
level: 1
topic: 2
tags: [comments]
---

## 1. What is it?

**A comment is text in your code that Python ignores. It is written for humans.**

In Python, a comment starts with `#` and continues to the end of the line.

```python
# This line is a comment
price = 100   # this is also a comment (inline)
```

---

## 2. Why does it exist?

Code tells the computer **what** to do. Comments tell people **why**.

Good comments help you and others understand code later, especially tricky parts. They are also useful to temporarily disable a line while testing.

---

## 3. When should I use it?

Write a comment when:

- The reason for something is not obvious.
- You use a clever or unusual approach.
- A line works around a bug or limitation.
- You leave a TODO for later.

Do not write comments that only repeat the code, like `x = 5  # set x to 5`.

---

## 4. How does it work?

### Single-line comment

```python
# Calculate the area
area = 5 * 4
```

### Inline comment

```python
tax = price * 0.18   # 18% GST
```

### Multi-line comments

Python has no special block-comment symbol. Use several `#` lines:

```python
# Step 1: read the file
# Step 2: clean the data
# Step 3: print the result
```

### Triple-quoted strings are not real comments

```python
"""This is a string, not a comment."""
```

If it is not assigned and not the first line of a module, class or function, Python simply ignores it, but it is still a string. Use `#` for comments.

### Special comments

- `# TODO:` reminds you of unfinished work.
- `# type: ignore` talks to type checkers.
- `# noqa` talks to linters.

---

## 5. Syntax and rules

Rules:

1. Start with `#`.
2. Everything after `#` on that line is ignored.
3. Put two spaces before an inline `#` and one space after it (PEP 8).
4. A `#` inside a string is part of the string.

```python
text = "Use # for comments"   # the first # is inside quotes
print(text)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Explain why

```python
# Convert minutes to seconds because the timer API uses seconds
timer_seconds = minutes * 60
```

### Example 2: Disable code while testing

```python
print("Start")
# print("This line is switched off")
print("End")
```

### Example 3: TODO note

```python
def save(data):
    # TODO: add error handling
    print("Saving", data)
```

### Example 4: Practice

Take a 10-line program you wrote and add comments only where the reason is not obvious.

---

## 8. Common mistakes

### Mistake 1: Commenting the obvious

`i = i + 1  # add one to i` adds noise.

### Mistake 2: Leaving outdated comments

A wrong comment is worse than none.

### Mistake 3: Using triple quotes as comments everywhere

They create string objects. Use `#`.

### Mistake 4: Commenting out huge code blocks and leaving them

Delete unused code. Version control remembers it.

---

## 9. Edge cases

### 1. `#` inside a string is not a comment

`"Item #5"` is just text.

### 2. Encoding comment

`# -*- coding: utf-8 -*-` on line 1 or 2 is read by Python.

### 3. Shebang line looks like a comment

`#!/usr/bin/env python3` is read by the operating system.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Docstring | Documentation string for modules, classes and functions |
| Documentation Conventions | Rules for writing docs |
| PEP 8 | Style guide with comment advice |
| TODO | A reminder comment |
| Linter | Reads special comments like `noqa` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write clear single-line comments.
- [ ] I know when not to comment.
- [ ] I can tell comments from docstrings.
