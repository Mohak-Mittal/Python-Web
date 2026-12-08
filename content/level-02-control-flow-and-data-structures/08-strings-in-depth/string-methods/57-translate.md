---
title: "translate()"
type: python-method
level: 2
topic: 8
tags: [translate]
---

## 1. What is it?

**`translate()` returns a copy of the string where characters are replaced or removed using a translation table made by `str.maketrans()`.**

```python
table = str.maketrans("abc", "xyz")
print("aabbcc".translate(table))
```

Output:

```text
xxyyzz
```

---

## 2. Why does it exist?

It changes many characters in a single fast pass.

---

## 3. When should I use it?

Use it to remove punctuation, swap characters and build simple ciphers.

---

## 4. How does it work?

```python
# delete vowels
t = str.maketrans("", "", "aeiou")
print("education".translate(t))          # dctn

# remove punctuation
import string
t = str.maketrans("", "", string.punctuation)
print("Hi, there!".translate(t))         # Hi there

# dictionary table
t = {ord("a"): "4", ord("e"): "3"}
print("leet".translate(t))               # l33t
```

Unmapped characters are left as they are. A value of `None` deletes the character.

---

## 5. Syntax and rules

```text
str.translate(table)
```

---

## 6. Parameters and return values

`table` is a mapping from code points to strings, code points or `None` (usually from `str.maketrans`). Returns a new `str`.

---

## 7. My practical examples

### Example 1: ROT13

```python
import string
a = string.ascii_lowercase
t = str.maketrans(a, a[13:] + a[:13])
print("hello".translate(t))
```

### Example 2: Delete digits

```python
t = str.maketrans("", "", "0123456789")
print("a1b2c3".translate(t))
```

### Example 3: Symbols to words

```python
t = str.maketrans({"&": " and ", "%": " percent"})
print("5%&more".translate(t))
```

### Example 4: Practice

Remove all punctuation and spaces from a sentence.

---

## 8. Common mistakes

### Mistake 1: Using string keys in a dict

Use `ord(c)` or `maketrans`.

### Mistake 2: Multi-character keys.

### Mistake 3: Ignoring the returned string.

---

## 9. Edge cases

### 1. Fast for large text.

### 2. Table lookups use code points.

### 3. Not for patterns.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| maketrans() | Builds the table |
| replace() | Simple replacement |
| re.sub() | Patterns |
| String Translation | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can translate and delete characters.
- [ ] I can build a ROT13.
