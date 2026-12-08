---
title: "String Slicing"
type: python-concept
level: 2
topic: 8
tags: [string-slicing]
---

## 1. What is it?

**String slicing extracts part of a string using `[start:stop:step]`.**

```python
s = "python"
print(s[1:4])      # yth
print(s[:2])       # py
print(s[3:])       # hon
print(s[::2])      # pto
```

---

## 2. Why does it exist?

Often you need a piece of text: a name from a line, the year from a date, a file extension, a middle section.

---

## 3. When should I use it?

Use slicing to take a prefix, suffix, middle part, every nth character or a reversed copy.

---

## 4. How does it work?

- `start` is included, `stop` is **not** included.
- Leaving out `start` means the beginning; leaving out `stop` means the end.
- `step` is the gap (default 1). A negative step goes backwards.

```text
 p  y  t  h  o  n
 0  1  2  3  4  5
```

```python
s = "python"
print(s[0:3])      # pyt
print(s[2:])       # thon
print(s[:-1])      # pytho
print(s[-3:])      # hon
print(s[::-1])     # nohtyp
print(s[::3])      # ph
print(s[5:1:-1])   # noht
```

### Safe boundaries

```python
print(s[2:100])    # thon (no error)
print(s[10:])      # ''   (empty)
```

### Makes a new string

```python
t = s[:]           # copy (same content)
```

---

## 5. Syntax and rules

```text
s[start:stop]
s[start:stop:step]
s[:stop]   s[start:]   s[:]   s[::step]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Date parts

```python
date = "2025-08-05"
print(date[:4], date[5:7], date[8:])
```

Output:

```text
2025 08 05
```

### Example 2: Remove last character

```python
print("hello!"[:-1])
```

### Example 3: Palindrome

```python
word = "madam"
print(word == word[::-1])
```

### Example 4: Practice

Print the middle three characters of a string with odd length.

---

## 8. Common mistakes

### Mistake 1: Expecting `stop` to be included

It is excluded.

### Mistake 2: Using step 0

`ValueError`.

### Mistake 3: Slicing backwards with the wrong order

`s[1:5:-1]` is empty.

---

## 9. Edge cases

### 1. Out-of-range slice indexes are clipped.

### 2. Slices create new strings.

### 3. `slice()` objects can be reused

`s[slice(1, 4)]`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Indexing | Single characters |
| Negative Indexing | Counting from the end |
| List Slicing | Same syntax |
| slice() | Built-in slice object |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can slice with all three parts.
- [ ] I can reverse and sample with step.
