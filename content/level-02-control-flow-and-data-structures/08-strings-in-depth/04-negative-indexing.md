---
title: "Negative Indexing"
type: python-concept
level: 2
topic: 8
tags: [negative-indexing]
---

## 1. What is it?

**Negative indexing counts characters from the end of the string: `-1` is the last character, `-2` the one before it, and so on.**

```python
s = "python"
print(s[-1], s[-2], s[-6])
```

Output:

```text
n o p
```

---

## 2. Why does it exist?

Getting the last character without knowing the length is common: file extensions, last digits, trailing symbols.

---

## 3. When should I use it?

Use negative indexes for the end of a string, for example the last character or the last few characters with slicing.

---

## 4. How does it work?

`s[-k]` is the same as `s[len(s) - k]`.

```python
name = "report.pdf"
print(name[-1])        # f
print(name[-3:])       # pdf
print(name[:-4])       # report
print(name[::-1])      # fdp.troper (reverse)
```

### Valid range

For length `n`, valid negative indexes are `-1` to `-n`.

```python
s = "abc"
print(s[-3])           # a
# s[-4]                # IndexError
```

### Last digit

```python
number = "40718"
print(int(number[-1]))     # 8
```

---

## 5. Syntax and rules

```text
s[-1]     last character
s[-n]     first character (n = len(s))
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: File extension

```python
filename = "photo.jpeg"
print(filename[-4:])
```

Output:

```text
jpeg
```

### Example 2: Last two characters

```python
print("Python"[-2:])
```

Output:

```text
on
```

### Example 3: Reverse

```python
print("stressed"[::-1])
```

Output:

```text
desserts
```

### Example 4: Practice

Check whether a word ends with the letter "s" using negative indexing.

---

## 8. Common mistakes

### Mistake 1: Using `-0`

It equals `0` (the first character).

### Mistake 2: Going past `-len(s)`

`IndexError`.

### Mistake 3: Confusing `s[-1]` with `s[1]`.

---

## 9. Edge cases

### 1. Empty string

`s[-1]` fails.

### 2. Mixing positive and negative in slices is allowed.

### 3. Works on lists and tuples too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positive Indexing | From the start |
| String Slicing | `[start:stop:step]` |
| endswith() | Better for suffix tests |
| List Indexing | Same rules |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use negative indexes and slices.
- [ ] I can reverse with `[::-1]`.
