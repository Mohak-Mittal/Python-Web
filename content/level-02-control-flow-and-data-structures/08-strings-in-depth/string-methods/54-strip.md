---
title: "strip()"
type: python-method
level: 2
topic: 8
tags: [strip]
---

## 1. What is it?

**`strip()` removes whitespace (or chosen characters) from both ends of a string.**

```python
print("  hello  ".strip() + "|")
```

Output:

```text
hello|
```

---

## 2. Why does it exist?

User input, file lines and web data often have stray spaces and new lines around them.

---

## 3. When should I use it?

Use it on input before comparing, converting or storing. It does not touch inner spaces.

---

## 4. How does it work?

```python
print("  hi there \n".strip())      # hi there
print("***hi***".strip("*"))         # hi
print("123abc321".strip("123"))      # abc   (set of characters)
print("abc".strip("xyz"))            # abc
```

### Collapse inner whitespace

```python
text = "a    b   c"
print(" ".join(text.split()))        # a b c
```

### Typical use

```python
name = input("Name: ").strip()
```

---

## 5. Syntax and rules

```text
str.strip([chars])
```

---

## 6. Parameters and return values

`chars` optional: characters to remove. Default is whitespace. Returns a new string.

---

## 7. My practical examples

### Example 1: Clean input

```python
print(repr("  Asha \n".strip()))
```

### Example 2: Remove quotes

```python
print('"hello"'.strip('"'))
```

### Example 3: Lines

```python
lines = ["a \n", " b\n"]
print([ln.strip() for ln in lines])
```

### Example 4: Practice

Clean a list of messy user names and print them in title case.

---

## 8. Common mistakes

### Mistake 1: Thinking the argument is a substring.

### Mistake 2: Expecting inner spaces removed.

### Mistake 3: Ignoring the result.

---

## 9. Edge cases

### 1. Stops at the first character outside the set on each side.

### 2. Unicode whitespace is removed.

### 3. `strip("")` removes nothing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| lstrip() / rstrip() | One side |
| removeprefix() / removesuffix() | Exact text |
| split() | Collapse whitespace |
| Whitespace Removal | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I clean text with `strip()`.
- [ ] I know the character-set rule.
