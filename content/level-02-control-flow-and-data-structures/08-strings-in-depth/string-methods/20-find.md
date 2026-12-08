---
title: "find()"
type: python-method
level: 2
topic: 8
tags: [find]
---

## 1. What is it?

**`find()` returns the lowest index where a substring is found, or `-1` if it is not found.**

```python
s = "hello world"
print(s.find("o"))
print(s.find("z"))
```

Output:

```text
4
-1
```

---

## 2. Why does it exist?

Many tasks need the position of text, not only whether it exists.

---

## 3. When should I use it?

Use `find` when missing text is normal. Use `index` when missing text should raise an error. Use `in` for a simple yes/no.

---

## 4. How does it work?

```python
s = "banana"
print(s.find("an"))          # 1
print(s.find("an", 2))       # 3  (start searching at index 2)
print(s.find("an", 2, 4))    # -1 (search only s[2:4])
print(s.find(""))            # 0
```

### Safe pattern

```python
i = s.find("x")
if i != -1:
    print("found at", i)
else:
    print("not found")
```

Do **not** write `if s.find("a"):` because `0` (found at the start) is falsy and `-1` (missing) is truthy.

### Find every match

```python
start = 0
while (i := s.find("a", start)) != -1:
    print(i)
    start = i + 1
```

---

## 5. Syntax and rules

```text
str.find(sub[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `sub` | Substring to look for |
| `start`, `end` | Optional range |

Returns the first index (`int`) or `-1`.

---

## 7. My practical examples

### Example 1: Extract after a colon

```python
line = "key:value"
print(line[line.find(":") + 1:])
```

### Example 2: Domain of an email

```python
email = "asha@example.com"
print(email[email.find("@") + 1:])
```

### Example 3: Missing

```python
print("python".find("java"))
```

### Example 4: Practice

Print the position of every space in a sentence.

---

## 8. Common mistakes

### Mistake 1: Using `if s.find(x):`

Wrong test.

### Mistake 2: Using `find` to test membership

`in` is clearer.

### Mistake 3: Forgetting that indexes start at 0.

---

## 9. Edge cases

### 1. Searches left to right; `rfind` searches from the right.

### 2. Empty substring returns the start index.

### 3. Case-sensitive.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| index() | Like find but raises an error |
| rfind() | From the right |
| in | Membership |
| count() | How many |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `find` and check for `-1`.
- [ ] I can find all occurrences.
