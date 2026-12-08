---
title: "SyntaxError"
type: python-concept
level: 4
topic: 18
tags: [syntaxerror]
---

## 1. What is it?

**`SyntaxError` is raised when Python cannot parse your code because it violates the grammar. Usually found when the file is compiled, before it runs.**

```python
try:
    compile('x = (', '<s>', 'exec')
except SyntaxError as e:
    print(e.msg)
```

Output:

```text
'(' was never closed
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `SyntaxError` covers this case.

---

## 3. When should I use it?

You will meet it when missing colon, bracket or quote.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`SyntaxError` inherits from `Exception`.

```python
print(SyntaxError.__mro__)
```

### Common causes

- Missing colon, bracket or quote.
- Wrong keyword use.
- Invalid indentation (subclass).
- Using features from a newer Python version.

### How to handle it

Read the message, the line number and the caret. Check the line above too. Editors and linters catch most syntax errors while you type.

---

## 5. Syntax and rules

```text
class SyntaxError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    compile('x = (', '<s>', 'exec')
except SyntaxError as e:
    print(e.msg)
```

### Example 2: Catch it

```python
try:
    try:
        compile('x = (', '<s>', 'exec')
    except SyntaxError as e:
        print(e.msg)
except SyntaxError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(SyntaxError, Exception))
```

### Example 4: Practice

Write a function that raises `SyntaxError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Looking only at the reported line.

### Mistake 2: Python-version mismatches (`match` on 3.9).

### Mistake 3: Copy-paste of smart quotes.

---

## 9. Edge cases

### 1. Has `msg`, `lineno`, `offset`, `text`, `filename`.

### 2. Cannot be caught in the same file, only around `compile`/`exec`/`import`.

### 3. Subclasses: `IndentationError`, `TabError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Syntax Errors | Concept |
| IndentationError | Subclass |
| TabError | Subclass |
| compile() | Test code strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `SyntaxError`.
- [ ] I know what usually causes it.
