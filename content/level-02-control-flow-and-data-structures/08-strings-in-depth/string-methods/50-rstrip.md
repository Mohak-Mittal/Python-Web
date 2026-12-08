---
title: "rstrip()"
type: python-method
level: 2
topic: 8
tags: [rstrip]
---

## 1. What is it?

**`rstrip()` removes whitespace (or chosen characters) from the right end of a string.**

```python
print("hi   ".rstrip() + "|")
```

Output:

```text
hi|
```

---

## 2. Why does it exist?

Trailing spaces and new lines (for example from file lines) often need to be removed.

---

## 3. When should I use it?

Use it to clean the end of text. Use `lstrip` for the start and `strip` for both.

---

## 4. How does it work?

```python
print("abc\n".rstrip())              # abc
print("hello!!!".rstrip("!"))         # hello
print("123.000".rstrip("0"))          # 123.
print("test.txt".rstrip(".txt"))      # tes   (character set!)
```

The argument is a **set of characters**. Use `removesuffix` for exact text.

### Reading lines

```python
for line in ["a\n", "b\n"]:
    print(repr(line.rstrip("\n")))
```

---

## 5. Syntax and rules

```text
str.rstrip([chars])
```

---

## 6. Parameters and return values

`chars` optional: characters to remove. Default is whitespace. Returns a new string.

---

## 7. My practical examples

### Example 1: Remove trailing new line

```python
print(repr("text\n".rstrip("\n")))
```

### Example 2: Trailing zeros

```python
print("12.500".rstrip("0").rstrip("."))
```

Output:

```text
12.5
```

### Example 3: Punctuation

```python
print("Wow!!!".rstrip("!"))
```

### Example 4: Practice

Remove trailing slashes from a URL.

---

## 8. Common mistakes

### Mistake 1: Thinking it removes a suffix string.

### Mistake 2: Removing needed zeros

`"100".rstrip("0")` gives `"1"`.

### Mistake 3: Ignoring the result.

---

## 9. Edge cases

### 1. Stops at the first character not in the set.

### 2. Only the right end is touched.

### 3. Unicode whitespace is included.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| lstrip() | Left end |
| strip() | Both ends |
| removesuffix() | Exact suffix |
| Whitespace Removal | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can trim the right end.
- [ ] I know the character-set rule.
