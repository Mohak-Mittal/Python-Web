---
title: "startswith()"
type: python-method
level: 2
topic: 8
tags: [startswith]
---

## 1. What is it?

**`startswith()` returns `True` if the string begins with the given prefix.**

```python
print("python".startswith("py"))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Checking how text begins is common: URLs, commands, comment lines, file names.

---

## 3. When should I use it?

Use it for prefix tests. Pass a tuple to test several prefixes.

---

## 4. How does it work?

```python
s = "https://example.com"
print(s.startswith("https"))                  # True
print(s.startswith(("http://", "https://")))  # True
print(s.startswith("HTTPS"))                  # False (case-sensitive)
print("hello".startswith("ell", 1))           # True (start at index 1)
print("hello".startswith(""))                 # True
```

### Case-insensitive

```python
print(s.lower().startswith("https"))
```

---

## 5. Syntax and rules

```text
str.startswith(prefix[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `prefix` | A string or a **tuple** of strings |
| `start`, `end` | Optional range to test |

Returns `bool`.

---

## 7. My practical examples

### Example 1: Skip comments

```python
for line in ["# note", "x = 1"]:
    if line.startswith("#"):
        continue
    print(line)
```

### Example 2: URLs

```python
print("ftp://site".startswith(("http", "https")))
```

### Example 3: Position

```python
print("abcdef".startswith("cd", 2))
```

### Example 4: Practice

Filter a list of file names that start with `"test_"`.

---

## 8. Common mistakes

### Mistake 1: Passing a list

Use a tuple.

### Mistake 2: Forgetting case.

### Mistake 3: Using slicing instead

Less readable.

---

## 9. Edge cases

### 1. Empty prefix returns `True`.

### 2. Prefix longer than the string returns `False`.

### 3. `removeprefix` removes it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| endswith() | The end |
| removeprefix() | Remove it |
| in | Anywhere in the string |
| Prefix and Suffix | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test one or many prefixes.
- [ ] I use tuples correctly.
