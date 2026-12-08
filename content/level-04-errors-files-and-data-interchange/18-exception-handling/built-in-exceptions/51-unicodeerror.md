---
title: "UnicodeError"
type: python-concept
level: 4
topic: 18
tags: [unicodeerror]
---

## 1. What is it?

**`UnicodeError` is raised when an encoding or decoding problem happens when converting between text (`str`) and bytes.**

```python
try:
    b'\xff'.decode('utf-8')
except UnicodeError as e:
    print(type(e).__name__)
```

Output:

```text
UnicodeDecodeError
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `UnicodeError` covers this case.

---

## 3. When should I use it?

You will meet it when reading a file with the wrong encoding.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`UnicodeError` inherits from `ValueError`.

```python
print(UnicodeError.__mro__)
```

### Common causes

- Reading a file with the wrong encoding.
- Encoding characters that the target encoding cannot represent.
- Mixed or corrupted data.

### How to handle it

Specify the right encoding (`encoding='utf-8'`), or use `errors='replace'` / `'ignore'` when data may be damaged.

```python
data = b'abc\xff'
print(data.decode('utf-8', errors='replace'))
```

---

## 5. Syntax and rules

```text
class UnicodeError(ValueError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    b'\xff'.decode('utf-8')
except UnicodeError as e:
    print(type(e).__name__)
```

### Example 2: Catch it

```python
try:
    try:
        b'\xff'.decode('utf-8')
    except UnicodeError as e:
        print(type(e).__name__)
except UnicodeError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(UnicodeError, ValueError))
```

### Example 4: Practice

Write a function that raises `UnicodeError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Not passing `encoding=` to `open()`.

### Mistake 2: Using `errors='ignore'` silently losing data.

### Mistake 3: Assuming ASCII.

---

## 9. Edge cases

### 1. Subclasses: `UnicodeDecodeError`, `UnicodeEncodeError`, `UnicodeTranslateError`.

### 2. Has `encoding`, `object`, `start`, `end`, `reason`.

### 3. Common when reading Windows files on Linux.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ValueError | Parent |
| Encoding and Decoding (Level 02) | Concept |
| File Encoding | Files |
| open(encoding=) | Fix |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `UnicodeError`.
- [ ] I know what usually causes it.
