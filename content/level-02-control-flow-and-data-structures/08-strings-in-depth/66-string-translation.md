---
title: "String Translation"
type: python-concept
level: 2
topic: 8
tags: [string-translation]
---

## 1. What is it?

**String translation replaces or deletes many single characters at once using a translation table.**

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

Replacing many characters one by one with `replace` is slow and clumsy. `translate` does it in a single pass.

---

## 3. When should I use it?

Use it to remove punctuation, swap characters, simple ciphers and character cleaning.

---

## 4. How does it work?

1. Build a table with `str.maketrans`.
2. Apply it with `s.translate(table)`.

### Forms of `maketrans`

```python
str.maketrans("abc", "xyz")                 # a->x, b->y, c->z
str.maketrans("ab", "xy", "!?")             # also delete ! and ?
str.maketrans({"a": "1", "b": None, "c": "XYZ"})   # dict: map, delete, expand
```

### Remove punctuation

```python
import string
table = str.maketrans("", "", string.punctuation)
print("Hello, World!".translate(table))       # Hello World
```

### ROT13

```python
import string
a = string.ascii_lowercase
rot = str.maketrans(a, a[13:] + a[:13])
print("hello".translate(rot))                 # uryyb
```

---

## 5. Syntax and rules

```text
str.maketrans(x[, y[, z]])
s.translate(table)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Digits to words

```python
t = str.maketrans({"1": "one", "2": "two"})
print("1+2".translate(t))
```

### Example 2: Remove vowels

```python
t = str.maketrans("", "", "aeiou")
print("education".translate(t))
```

Output:

```text
dctn
```

### Example 3: Smart quotes

```python
t = str.maketrans({"“": '"', "”": '"'})
print("“hi”".translate(t))
```

### Example 4: Practice

Remove all digits from a string with `translate`.

---

## 8. Common mistakes

### Mistake 1: Different lengths in the 2-string form

`ValueError`.

### Mistake 2: Using `replace` in a loop

Slower and longer.

### Mistake 3: Expecting multi-character keys

Keys must be single characters.

---

## 9. Edge cases

### 1. Table keys are Unicode code points.

### 2. Unmapped characters stay unchanged.

### 3. Returns a new string.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| maketrans() / translate() | Method notes |
| replace() | One text at a time |
| string.punctuation | Common set |
| re.sub() | Patterns |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build and use translation tables.
- [ ] I can remove punctuation.
