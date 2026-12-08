---
title: "Syntax Errors"
type: python-concept
level: 4
topic: 18
tags: [syntax-errors]
---

## 1. What is it?

**A syntax error means Python cannot understand your code because it breaks the language rules. It is found before the program runs.**

```python
if 5 > 3
    print("yes")
```

Python reports:

```text
SyntaxError: expected ':'
```

---

## 2. Why does it exist?

Python reads the whole file first. If the grammar is wrong, it stops immediately and tells you where.

---

## 3. When should I use it?

You meet syntax errors while learning and typing code. Fix them first, because nothing runs until they are gone.

---

## 4. How does it work?

### Common causes

| Cause | Example |
|---|---|
| Missing colon | `if x > 1` |
| Unclosed bracket or quote | `print("hi"` |
| Wrong indentation | `IndentationError` |
| Misspelled keyword | `fro i in x:` |
| Using `=` for comparison | `if x = 5:` |
| Using a keyword as a name | `class = 1` |

### Reading the message

```text
  File "demo.py", line 2
    print("hi"
          ^
SyntaxError: '(' was never closed
```

- The line number shows **where Python noticed** the problem. The real mistake can be on the line before.
- The `^` points near the problem.

### Catching it (rare)

Syntax errors in the file itself cannot be caught. Only code compiled at run time can be:

```python
try:
    compile("x = (", "<test>", "exec")
except SyntaxError as e:
    print("Problem:", e.msg, "line", e.lineno)
```

---

## 5. Syntax and rules

```text
SyntaxError    IndentationError (subclass)    TabError (subclass)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Missing colon

```python
try:
    compile("if True print(1)", "<s>", "exec")
except SyntaxError as e:
    print(e.msg)
```

### Example 2: Unclosed bracket

```python
try:
    compile("x = [1, 2", "<s>", "exec")
except SyntaxError as e:
    print(type(e).__name__)
```

### Example 3: Valid

```python
compile("x = 1", "<s>", "exec")
print("ok")
```

### Example 4: Practice

Write five lines with different syntax mistakes and fix each using the error message.

---

## 8. Common mistakes

### Mistake 1: Looking only at the reported line.

### Mistake 2: Ignoring the `^` marker.

### Mistake 3: Trying to `try/except` a syntax error in the same file.

---

## 9. Edge cases

### 1. Errors in imported modules appear at import time.

### 2. `SyntaxWarning` is a milder cousin.

### 3. Python 3.10+ gives much better messages.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Runtime Errors | Found while running |
| Logical Errors | Wrong results |
| IndentationError | A subclass |
| compile() | Check code strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and fix syntax errors.
- [ ] I know they stop the program before it starts.
