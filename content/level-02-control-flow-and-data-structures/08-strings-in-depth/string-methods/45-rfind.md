---
title: "rfind()"
type: python-method
level: 2
topic: 8
tags: [rfind]
---

## 1. What is it?

**`rfind()` returns the highest index where a substring is found (searching from the right), or `-1` if not found.**

```python
print("banana".rfind("a"))
```

Output:

```text
5
```

---

## 2. Why does it exist?

Sometimes you need the **last** occurrence: the last dot in a file name, the last slash in a path.

---

## 3. When should I use it?

Use it for the last match. Use `find` for the first.

---

## 4. How does it work?

```python
s = "a.b.c"
print(s.find("."))          # 1
print(s.rfind("."))         # 3
print(s.rfind("x"))         # -1
print("banana".rfind("a", 0, 4))     # 3  (search in s[0:4])
```

### File extension

```python
name = "archive.tar.gz"
i = name.rfind(".")
print(name[i + 1:])         # gz
```

---

## 5. Syntax and rules

```text
str.rfind(sub[, start[, end]])
```

---

## 6. Parameters and return values

Same parameters as `find`. Returns the highest index or `-1`.

---

## 7. My practical examples

### Example 1: Last slash

```python
path = "/usr/local/bin/python"
print(path[path.rfind("/") + 1:])
```

### Example 2: Last space

```python
sentence = "to be or not"
print(sentence[sentence.rfind(" ") + 1:])
```

### Example 3: Not found

```python
print("abc".rfind("z"))
```

### Example 4: Practice

Get the domain extension (text after the last dot) from a URL.

---

## 8. Common mistakes

### Mistake 1: Using `if s.rfind(x):`

`0` and `-1` pitfalls.

### Mistake 2: Expecting the highest index of the match end

It returns the start index.

### Mistake 3: Confusing with `find`.

---

## 9. Edge cases

### 1. Returns the start of the last match.

### 2. Overlapping matches are considered.

### 3. Empty substring returns `len(s)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| find() | First match |
| rindex() | Raises on missing |
| rpartition() | Split at the last match |
| os.path.splitext | File extensions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find last occurrences.
- [ ] I handle `-1`.
