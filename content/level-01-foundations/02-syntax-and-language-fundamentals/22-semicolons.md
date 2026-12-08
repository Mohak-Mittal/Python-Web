---
title: "Semicolons"
type: python-concept
level: 1
topic: 2
tags: [semicolons]
---

## 1. What is it?

**A semicolon `;` can separate several statements written on one line. In Python it is allowed but almost never used.**

```python
x = 5; y = 10; print(x + y)
```

This works, but normal Python style puts each statement on its own line.

---

## 2. Why does it exist?

Semicolons exist because people coming from C, Java or JavaScript are used to them. Python does not need them: a new line already ends a statement.

---

## 3. When should I use it?

In normal Python code: **do not use them.**

You may see them in:

- Quick one-line commands: `python -c "import sys; print(sys.version)"`.
- Code written by people from other languages.
- Very short throw-away tests.

---

## 4. How does it work?

### Without semicolons (standard)

```python
x = 5
y = 10
print(x + y)
```

### With semicolons (legal)

```python
x = 5; y = 10; print(x + y)
```

Both print:

```text
15
```

### Trailing semicolon

```python
print("hi");
```

This also works, but it is unnecessary.

### Where they are useful

The command line `-c` option takes one string. Semicolons let you pack several statements in it:

```text
python -c "import platform; print(platform.python_version())"
```

---

## 5. Syntax and rules

Rules:

1. `;` separates simple statements on the same line.
2. You cannot put a compound statement (like `if` with a block) after a semicolon.
3. PEP 8 says to avoid them.

```python
# Not allowed
x = 5; if x > 3: print("big")     # SyntaxError
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Legal but not recommended

```python
a = 3; b = 4; print(a * b)
```

### Example 2: Command line use

```text
python -c "x = 4; y = 5; print(x + y)"
```

### Example 3: The clean version

```python
a = 3
b = 4
print(a * b)
```

### Example 4: Practice

Rewrite a one-line program that uses three semicolons into three separate lines.

---

## 8. Common mistakes

### Mistake 1: Ending every line with a semicolon

Unneeded in Python.

### Mistake 2: Trying to combine compound statements

`for x in y: print(x); print("done")` makes the second print part of the loop line.

### Mistake 3: Believing semicolons are required

They are optional and discouraged.

---

## 9. Edge cases

### 1. A lone semicolon is a syntax error

`;` on its own is invalid.

### 2. Linters warn

Tools like flake8 report semicolons (E702, E703).

### 3. In a loop one-liner the semicolon joins statements in the loop body

This can surprise you.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Statement | What a semicolon separates |
| Line Continuation | Splitting one statement over lines |
| PEP 8 | Style guide discouraging semicolons |
| python -c | Command-line code option |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know semicolons are optional.
- [ ] I write one statement per line.
- [ ] I can read code that contains semicolons.
