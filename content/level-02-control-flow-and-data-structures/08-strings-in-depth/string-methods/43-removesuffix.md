---
title: "removesuffix()"
type: python-method
level: 2
topic: 8
tags: [removesuffix]
---

## 1. What is it?

**`removesuffix()` returns a copy of the string without the given suffix (Python 3.9+). If the suffix is missing, the string is unchanged.**

```python
print("report.pdf".removesuffix(".pdf"))
```

Output:

```text
report
```

---

## 2. Why does it exist?

It removes an exact ending safely, unlike `rstrip` which removes a set of characters.

---

## 3. When should I use it?

Use it to cut file extensions, units and known endings.

---

## 4. How does it work?

```python
print("data.csv".removesuffix(".csv"))     # data
print("data.txt".removesuffix(".csv"))     # data.txt (unchanged)
print("100kg".removesuffix("kg"))          # 100
```

### The `rstrip` trap

```python
print("test.txt".rstrip(".txt"))           # 'tes'  (wrong!)
print("test.txt".removesuffix(".txt"))     # 'test'
```

---

## 5. Syntax and rules

```text
str.removesuffix(suffix)
```

---

## 6. Parameters and return values

`suffix` is a string. Returns a new string.

---

## 7. My practical examples

### Example 1: Extension

```python
print("photo.jpg".removesuffix(".jpg"))
```

### Example 2: Units

```python
print(int("42px".removesuffix("px")))
```

### Example 3: Several files

```python
print([f.removesuffix(".py") for f in ["a.py", "b.py"]])
```

### Example 4: Practice

Remove a trailing `"?"` from a question only if present.

---

## 8. Common mistakes

### Mistake 1: Using `rstrip` for suffixes.

### Mistake 2: Using on Python older than 3.9.

### Mistake 3: Expecting several suffixes to be removed.

---

## 9. Edge cases

### 1. Removes at most one suffix.

### 2. Case-sensitive.

### 3. Empty suffix returns the same string.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| removeprefix() | Start version |
| rstrip() | Character set |
| endswith() | Test first |
| pathlib.Path.stem | For files |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can remove exact suffixes.
- [ ] I avoid the `rstrip` trap.
