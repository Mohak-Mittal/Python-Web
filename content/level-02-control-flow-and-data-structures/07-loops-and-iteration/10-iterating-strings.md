---
title: "Iterating Strings"
type: python-concept
level: 2
topic: 7
tags: [iterating-strings]
---

## 1. What is it?

**Iterating a string means looping over its characters one at a time.**

```python
for ch in "hello":
    print(ch)
```

Output:

```text
h
e
l
l
o
```

---

## 2. Why does it exist?

Text processing (counting letters, checking characters, converting) starts by visiting each character.

---

## 3. When should I use it?

Use it to count, filter, transform or validate text.

---

## 4. How does it work?

A string is a sequence, so `for` gives one character (a length-1 string) per pass.

```python
word = "banana"
count = 0
for ch in word:
    if ch == "a":
        count += 1
print(count)
```

Output:

```text
3
```

### With index

```python
for i, ch in enumerate("abc"):
    print(i, ch)
```

### Build a new string

```python
result = ""
for ch in "Hello World":
    if ch.isupper():
        result += ch
print(result)
```

Output:

```text
HW
```

### Reverse

```python
for ch in reversed("abc"):
    print(ch, end="")
```

### Words, not characters

```python
for word in "to be or not".split():
    print(word)
```

---

## 5. Syntax and rules

```text
for char in string:
    statements
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Count vowels

```python
text = "Education"
print(sum(1 for c in text.lower() if c in "aeiou"))
```

Output:

```text
5
```

### Example 2: Remove digits

```python
s = "a1b2c3"
print("".join(c for c in s if not c.isdigit()))
```

Output:

```text
abc
```

### Example 3: Caesar shift

```python
msg = "abc"
print("".join(chr(ord(c) + 1) for c in msg))
```

### Example 4: Practice

Check if a password has at least one digit and one uppercase letter.

---

## 8. Common mistakes

### Mistake 1: Building strings with `+=` for large data

Use `join`.

### Mistake 2: Expecting words

Strings give characters; use `split()` for words.

### Mistake 3: Trying to modify characters

Strings are immutable.

---

## 9. Edge cases

### 1. Unicode

One visible symbol may be several code points.

### 2. Empty string

Loop body never runs.

### 3. Surrogates and emoji

Iteration is by code point.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Iteration | Same topic in the strings chapter |
| enumerate() | With positions |
| String Methods | isalpha, isdigit, etc. |
| join() | Rebuild strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over characters.
- [ ] I can count and filter characters.
