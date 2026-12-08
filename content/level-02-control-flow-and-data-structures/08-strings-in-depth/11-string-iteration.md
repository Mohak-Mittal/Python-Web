---
title: "String Iteration"
type: python-concept
level: 2
topic: 8
tags: [string-iteration]
---

## 1. What is it?

**String iteration means looping over a string to get its characters one by one.**

```python
for ch in "abc":
    print(ch)
```

Output:

```text
a
b
c
```

---

## 2. Why does it exist?

Counting, filtering and transforming text all begin with visiting each character.

---

## 3. When should I use it?

Use it to count letters, validate characters, build new strings, and process each symbol.

---

## 4. How does it work?

```python
text = "Hello World"
upper = 0
for ch in text:
    if ch.isupper():
        upper += 1
print(upper)            # 2
```

### With index

```python
for i, ch in enumerate("hey"):
    print(i, ch)
```

### Comprehensions

```python
print([ch.upper() for ch in "abc"])
print("".join(ch for ch in "a1b2" if ch.isalpha()))   # ab
```

### Count with a dictionary

```python
counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

Output:

```text
{'b': 1, 'a': 3, 'n': 2}
```

### Use `collections.Counter`

```python
from collections import Counter
print(Counter("banana"))
```

---

## 5. Syntax and rules

```text
for char in string:
    ...
[expr for char in string if cond]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Reverse by loop

```python
result = ""
for ch in "python":
    result = ch + result
print(result)
```

### Example 2: Digits only

```python
s = "a1b22c"
print("".join(c for c in s if c.isdigit()))
```

### Example 3: Vowel count

```python
print(sum(c in "aeiou" for c in "education"))
```

Output:

```text
5
```

### Example 4: Practice

Find the most common letter in a sentence.

---

## 8. Common mistakes

### Mistake 1: Expecting words

You get characters. Use `split()`.

### Mistake 2: Modifying while iterating

Strings are immutable; build a new one.

### Mistake 3: Using `+=` in huge loops

Use `join`.

---

## 9. Edge cases

### 1. Unicode

Iteration is by code point.

### 2. Empty string gives no iterations.

### 3. Strings are sequences

`reversed()`, `len()` work.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterating Strings | Loop chapter |
| enumerate() | With positions |
| Counter | Counting characters |
| String Methods | isalpha, isdigit |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over text.
- [ ] I can count and filter characters.
