---
title: "String Searching"
type: python-concept
level: 2
topic: 8
tags: [string-searching]
---

## 1. What is it?

**String searching means finding where a substring appears (or if it appears at all).**

```python
text = "the cat sat on the mat"
print("cat" in text)         # True
print(text.find("sat"))      # 8
print(text.count("the"))     # 2
```

---

## 2. Why does it exist?

Reading logs, validating input and extracting data all start by locating text.

---

## 3. When should I use it?

Use `in` for yes/no, `find`/`index` for position, `count` for how many, `startswith`/`endswith` for edges, and `re` for patterns.

---

## 4. How does it work?

| Tool | Returns | If missing |
|---|---|---|
| `sub in s` | `True`/`False` | `False` |
| `s.find(sub)` | first index | `-1` |
| `s.rfind(sub)` | last index | `-1` |
| `s.index(sub)` | first index | `ValueError` |
| `s.rindex(sub)` | last index | `ValueError` |
| `s.count(sub)` | number of non-overlapping matches | `0` |
| `s.startswith(x)` | `bool` | `False` |
| `s.endswith(x)` | `bool` | `False` |

### Find all positions

```python
s = "banana"
pos = []
start = s.find("a")
while start != -1:
    pos.append(start)
    start = s.find("a", start + 1)
print(pos)
```

Output:

```text
[1, 3, 5]
```

### Limit the range

```python
print("banana".find("a", 2))        # 3
print("banana".find("a", 2, 3))     # -1
```

### Patterns

```python
import re
print(re.findall(r"\d+", "a1b22c333"))      # ['1', '22', '333']
```

---

## 5. Syntax and rules

```text
s.find(sub[, start[, end]])
s.index(sub[, start[, end]])
s.count(sub[, start[, end]])
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Check extension

```python
print("report.pdf".endswith(".pdf"))
```

### Example 2: Extract after a marker

```python
line = "name=Asha"
i = line.find("=")
print(line[i + 1:])
```

### Example 3: Count words

```python
print("to be or not to be".count("be"))
```

Output:

```text
2
```

### Example 4: Practice

Find every position of the letter "e" in a sentence.

---

## 8. Common mistakes

### Mistake 1: Using `if s.find(x):`

`-1` is truthy and `0` is falsy. Test with `!= -1` or use `in`.

### Mistake 2: Using `index` without handling errors

`ValueError`.

### Mistake 3: Forgetting case

Normalise with `lower()`.

---

## 9. Edge cases

### 1. Empty substring

`find("")` returns `0`.

### 2. `count` does not count overlaps

`"aaa".count("aa")` is `1`.

### 3. Slicing bounds follow slice rules.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Membership | `in` |
| String Replacing | Change what you find |
| Regular expressions | Pattern search |
| find() / index() | Detailed notes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose the right search tool.
- [ ] I handle the `-1` result correctly.
