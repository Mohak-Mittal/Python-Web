---
title: "maketrans()"
type: python-method
level: 2
topic: 8
tags: [maketrans]
---

## 1. What is it?

**`maketrans()` builds a translation table (used by `translate()`) that maps characters to replacements or deletes them.**

```python
table = str.maketrans("abc", "123")
print("aabbcc".translate(table))
```

Output:

```text
112233
```

---

## 2. Why does it exist?

It prepares the lookup table once so `translate()` can change many characters in one pass.

---

## 3. When should I use it?

Use it with `translate()` for removing punctuation, swapping characters and simple ciphers.

---

## 4. How does it work?

Three forms:

```python
# 1) one dict: char -> replacement / None (delete) / longer string
str.maketrans({"a": "A", "b": None, "c": "XYZ"})

# 2) two equal-length strings: x[i] -> y[i]
str.maketrans("abc", "123")

# 3) three strings: also delete the characters in z
str.maketrans("ab", "12", "!?")
```

The table is a dict from Unicode code points to replacements:

```python
print(str.maketrans("a", "b"))        # {97: 98}
```

It is a **static method**, so call it on `str`.

---

## 5. Syntax and rules

```text
str.maketrans(dict)
str.maketrans(x, y[, z])
```

---

## 6. Parameters and return values

| Form | Meaning |
|---|---|
| `dict` | Keys are characters or code points; values are strings, code points or `None` |
| `x`, `y` | Equal-length strings |
| `z` | Characters to delete |

Returns a `dict` of code points.

---

## 7. My practical examples

### Example 1: Delete characters

```python
t = str.maketrans("", "", "aeiou")
print("education".translate(t))
```

Output:

```text
dctn
```

### Example 2: Swap

```python
t = str.maketrans("ab", "ba")
print("abba cab".translate(t))
```

### Example 3: Dict form

```python
t = str.maketrans({"&": "and", "!": None})
print("fish & chips!".translate(t))
```

### Example 4: Practice

Replace every digit with `#` using a table.

---

## 8. Common mistakes

### Mistake 1: Unequal lengths in the 2-string form

`ValueError`.

### Mistake 2: Multi-character keys in a dict

Keys must be single characters.

### Mistake 3: Forgetting to call `translate`.

---

## 9. Edge cases

### 1. Works on code points.

### 2. Unmapped characters stay.

### 3. Reusable for many strings.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| translate() | Applies the table |
| String Translation | Overview |
| replace() | Simple replacement |
| string.punctuation | Useful set |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build tables in all three forms.
- [ ] I can use them with `translate()`.
