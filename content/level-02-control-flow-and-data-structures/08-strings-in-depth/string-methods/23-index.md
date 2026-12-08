---
title: "index()"
type: python-method
level: 2
topic: 8
tags: [index]
---

## 1. What is it?

**`index()` returns the lowest index of a substring, like `find()`, but raises `ValueError` if it is not found.**

```python
print("hello".index("l"))
```

Output:

```text
2
```

---

## 2. Why does it exist?

Sometimes missing text is an error. `index` makes that explicit and avoids the `-1` trap.

---

## 3. When should I use it?

Use `index` when the substring must exist. Use `find` when absence is normal.

---

## 4. How does it work?

```python
s = "banana"
print(s.index("an"))             # 1
print(s.index("an", 2))          # 3
# s.index("x")                   # ValueError: substring not found
```

### Handle the error

```python
try:
    pos = s.index("x")
except ValueError:
    pos = -1
```

### Compare

| | Missing result |
|---|---|
| `find` | `-1` |
| `index` | `ValueError` |

---

## 5. Syntax and rules

```text
str.index(sub[, start[, end]])
```

---

## 6. Parameters and return values

Same parameters as `find`. Returns an `int` or raises `ValueError`.

---

## 7. My practical examples

### Example 1: Split at a required symbol

```python
line = "a=1"
i = line.index("=")
print(line[:i], line[i + 1:])
```

### Example 2: Guard

```python
try:
    "abc".index("z")
except ValueError as e:
    print("Error:", e)
```

### Example 3: From a start

```python
print("abcabc".index("c", 3))
```

Output:

```text
5
```

### Example 4: Practice

Write a function that returns the text between two markers, raising an error if a marker is missing.

---

## 8. Common mistakes

### Mistake 1: Not catching `ValueError`.

### Mistake 2: Confusing with `list.index`

Same idea, different type.

### Mistake 3: Using it for yes/no tests

Use `in`.

---

## 9. Edge cases

### 1. `rindex` searches from the right.

### 2. Empty substring returns the start.

### 3. Case-sensitive.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| find() | Returns -1 instead |
| rindex() | From the right |
| List index() | Same name |
| in | Membership |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between `find` and `index`.
- [ ] I can handle `ValueError`.
