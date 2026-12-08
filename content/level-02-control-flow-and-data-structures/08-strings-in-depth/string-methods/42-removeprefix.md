---
title: "removeprefix()"
type: python-method
level: 2
topic: 8
tags: [removeprefix]
---

## 1. What is it?

**`removeprefix()` returns a copy of the string without the given prefix (Python 3.9+). If the prefix is missing, the string is unchanged.**

```python
print("https://site.com".removeprefix("https://"))
```

Output:

```text
site.com
```

---

## 2. Why does it exist?

It removes an exact starting text safely, unlike `lstrip` which removes a set of characters.

---

## 3. When should I use it?

Use it to cut protocols, tags, labels and known prefixes.

---

## 4. How does it work?

```python
print("test_file".removeprefix("test_"))    # file
print("file".removeprefix("test_"))         # file (unchanged)
print("aaa".removeprefix("a"))              # aa (only once)
```

### Compare with `lstrip`

```python
print("aaab".lstrip("a"))        # b      (all matching characters)
print("aaab".removeprefix("a"))  # aab    (one exact prefix)
```

### Older Python

```python
def removeprefix(s, p):
    return s[len(p):] if s.startswith(p) else s
```

---

## 5. Syntax and rules

```text
str.removeprefix(prefix)
```

---

## 6. Parameters and return values

`prefix` is a string. Returns a new string.

---

## 7. My practical examples

### Example 1: URL

```python
print("http://x.org".removeprefix("http://"))
```

### Example 2: Test names

```python
tests = ["test_add", "test_sub"]
print([t.removeprefix("test_") for t in tests])
```

### Example 3: Missing prefix

```python
print("hello".removeprefix("x"))
```

### Example 4: Practice

Remove a leading `"Mr. "` from names only when present.

---

## 8. Common mistakes

### Mistake 1: Using `lstrip` for prefixes

It removes a set of characters.

### Mistake 2: Using on Python older than 3.9.

### Mistake 3: Expecting repeated removal.

---

## 9. Edge cases

### 1. Removes at most one prefix.

### 2. Case-sensitive.

### 3. Empty prefix returns the same string.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| removesuffix() | End version |
| lstrip() | Character set |
| startswith() | Test first |
| Prefix and Suffix | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can remove exact prefixes.
- [ ] I avoid the `lstrip` trap.
