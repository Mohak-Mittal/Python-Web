---
title: "TabError"
type: python-concept
level: 4
topic: 18
tags: [taberror]
---

## 1. What is it?

**`TabError` is raised when tabs and spaces are mixed in a way that makes the indentation ambiguous.**

```python
src = 'if True:\n        x = 1\n\ty = 2\n'
try:
    compile(src, '<s>', 'exec')
except TabError as e:
    print(type(e).__name__)
```

Output:

```text
TabError
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `TabError` covers this case.

---

## 3. When should I use it?

You will meet it when mixing tab characters and spaces within one block.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`TabError` inherits from `IndentationError`.

```python
print(TabError.__mro__)
```

### Common causes

- Mixing tab characters and spaces within one block.
- Editors configured to insert tabs.

### How to handle it

Use spaces only (4 per level). Configure your editor to convert tabs to spaces, and run `python -tt` or a linter to detect inconsistencies.

---

## 5. Syntax and rules

```text
class TabError(IndentationError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
src = 'if True:\n        x = 1\n\ty = 2\n'
try:
    compile(src, '<s>', 'exec')
except TabError as e:
    print(type(e).__name__)
```

### Example 2: Catch it

```python
try:
    src = 'if True:\n        x = 1\n\ty = 2\n'
    try:
        compile(src, '<s>', 'exec')
    except TabError as e:
        print(type(e).__name__)
except TabError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(TabError, IndentationError))
```

### Example 4: Practice

Write a function that raises `TabError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Editors that insert tabs by default.

### Mistake 2: Copy-pasted code with tabs.

### Mistake 3: Assuming tabs look the same everywhere.

---

## 9. Edge cases

### 1. Only inconsistent mixes raise it.

### 2. Subclass of `IndentationError`.

### 3. Python 3 is strict about this.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| IndentationError | Parent |
| Indentation (Level 01) | Rules |
| PEP 8 | Style |
| Code editors (Level 01) | Settings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `TabError`.
- [ ] I know what usually causes it.
