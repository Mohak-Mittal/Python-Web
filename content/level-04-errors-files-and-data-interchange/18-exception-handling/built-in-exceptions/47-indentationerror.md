---
title: "IndentationError"
type: python-concept
level: 4
topic: 18
tags: [indentationerror]
---

## 1. What is it?

**`IndentationError` is raised when indentation is wrong: missing, unexpected, or inconsistent.**

```python
try:
    compile('if True:\nprint(1)', '<s>', 'exec')
except IndentationError as e:
    print(e.msg)
```

Output:

```text
expected an indented block after 'if' statement on line 1
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `IndentationError` covers this case.

---

## 3. When should I use it?

You will meet it when no indentation after a colon.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`IndentationError` inherits from `SyntaxError`.

```python
print(IndentationError.__mro__)
```

### Common causes

- No indentation after a colon.
- Unexpected indent.
- Dedent that matches no earlier level.

### How to handle it

Use 4 spaces consistently, and let the editor handle indentation. Turn on 'show whitespace'.

---

## 5. Syntax and rules

```text
class IndentationError(SyntaxError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    compile('if True:\nprint(1)', '<s>', 'exec')
except IndentationError as e:
    print(e.msg)
```

### Example 2: Catch it

```python
try:
    try:
        compile('if True:\nprint(1)', '<s>', 'exec')
    except IndentationError as e:
        print(e.msg)
except IndentationError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(IndentationError, SyntaxError))
```

### Example 4: Practice

Write a function that raises `IndentationError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Mixing tabs and spaces.

### Mistake 2: Copy-paste from other sources.

### Mistake 3: Using 2 spaces in one place and 4 in another.

---

## 9. Edge cases

### 1. Subclass of `SyntaxError`.

### 2. `TabError` is a sub-case for tab/space mixing.

### 3. Blank lines and comments do not matter.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| SyntaxError | Parent |
| TabError | Subclass |
| Indentation (Level 01) | Rules |
| PEP 8 | Four spaces |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `IndentationError`.
- [ ] I know what usually causes it.
