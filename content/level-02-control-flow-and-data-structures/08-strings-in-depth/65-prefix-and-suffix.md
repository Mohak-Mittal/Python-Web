---
title: "Prefix and Suffix"
type: python-concept
level: 2
topic: 8
tags: [prefix-and-suffix]
---

## 1. What is it?

**Prefix and suffix tools check or remove the start or end of a string.**

```python
f = "report.pdf"
print(f.startswith("rep"))
print(f.endswith(".pdf"))
print(f.removesuffix(".pdf"))
```

Output:

```text
True
True
report
```

---

## 2. Why does it exist?

File names, URLs and codes follow patterns at the start or end. Dedicated methods are clearer and safer than slicing.

---

## 3. When should I use it?

Use `startswith`/`endswith` to test, `removeprefix`/`removesuffix` (Python 3.9+) to cut exact text.

---

## 4. How does it work?

```python
url = "https://example.com"
print(url.startswith(("http://", "https://")))     # True (tuple of options)
print(url.removeprefix("https://"))                # example.com

name = "image.png"
print(name.endswith((".png", ".jpg")))             # True
```

### Why not `strip`?

```python
print("test.txt".strip(".txt"))          # 'es'  (character set!)
print("test.txt".removesuffix(".txt"))   # 'test'
```

### Only removes if present

```python
print("abc".removeprefix("x"))     # abc (unchanged)
```

### Older Python

```python
if s.startswith(p):
    s = s[len(p):]
```

---

## 5. Syntax and rules

```text
s.startswith(prefix[, start[, end]])
s.endswith(suffix[, start[, end]])
s.removeprefix(prefix)
s.removesuffix(suffix)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Filter files

```python
files = ["a.py", "b.txt", "c.py"]
print([f for f in files if f.endswith(".py")])
```

### Example 2: Strip a protocol

```python
print("http://site.com".removeprefix("http://"))
```

### Example 3: Several prefixes

```python
print("Dr. Rao".startswith(("Dr.", "Mr.", "Ms.")))
```

### Example 4: Practice

Remove a file extension safely from any file name.

---

## 8. Common mistakes

### Mistake 1: Using `strip` to remove words

Use `removeprefix`/`removesuffix`.

### Mistake 2: Passing a list

Use a tuple of prefixes.

### Mistake 3: Using on Python older than 3.9

`removeprefix` is missing.

---

## 9. Edge cases

### 1. Case-sensitive.

### 2. Empty prefix always matches.

### 3. No error if the prefix is missing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| startswith() / endswith() | Method notes |
| removeprefix() / removesuffix() | Method notes |
| strip() | Character-set removal |
| pathlib | Better for file names |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test and remove prefixes and suffixes.
- [ ] I avoid the `strip` trap.
