---
title: "Positive Indexing"
type: python-concept
level: 2
topic: 8
tags: [positive-indexing]
---

## 1. What is it?

**Positive indexing counts characters from the start of the string: the first character is `0`, the next is `1`, and so on.**

```python
s = "hello"
print(s[0], s[1], s[4])
```

Output:

```text
h e o
```

---

## 2. Why does it exist?

Counting from the start is natural for reading text left to right and for loops that go forward.

---

## 3. When should I use it?

Use positive indexes when you know the position from the start: the first letter, the third character, a fixed-format field.

---

## 4. How does it work?

For a string of length `n` the valid positive indexes are `0` to `n - 1`.

```python
code = "AB-1234"
print(code[0:2])      # AB   (slice)
print(code[3])        # 1
print(code[2])        # -
```

### Looping with positive indexes

```python
text = "abc"
for i in range(len(text)):
    print(i, text[i])
```

Output:

```text
0 a
1 b
2 c
```

### Fixed-width data

```python
record = "2025-08-05"
year, month, day = record[:4], record[5:7], record[8:]
print(year, month, day)
```

---

## 5. Syntax and rules

```text
s[0]        first character
s[n - 1]    last character
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Initials

```python
first, last = "Asha", "Rao"
print(first[0] + last[0])
```

### Example 2: Check first letter

```python
word = "Python"
print(word[0].isupper())
```

### Example 3: Every other character

```python
s = "abcdef"
for i in range(0, len(s), 2):
    print(s[i], end="")
```

Output:

```text
ace
```

### Example 4: Practice

Print the characters at positions 1, 3 and 5 of `"programming"`.

---

## 8. Common mistakes

### Mistake 1: Using `len(s)` as an index

It is one past the end.

### Mistake 2: Counting from 1

Python counts from 0.

### Mistake 3: Indexing an empty string

`IndexError`.

---

## 9. Edge cases

### 1. `s[0]` of a one-letter string works.

### 2. Large indexes raise errors but slices are safe.

### 3. Booleans work as indexes (`s[True]`) but avoid it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Indexing | The overview |
| Negative Indexing | From the end |
| len() | Length of the string |
| String Slicing | Ranges |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compute valid indexes from the length.
- [ ] I can extract fixed fields by position.
