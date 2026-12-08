---
title: "title()"
type: python-method
level: 2
topic: 8
tags: [title]
---

## 1. What is it?

**`title()` returns a copy of the string where each word starts with an upper-case letter and the other letters are lower case.**

```python
print("hello big world".title())
```

Output:

```text
Hello Big World
```

---

## 2. Why does it exist?

Names, headings and titles need word-by-word capitalisation.

---

## 3. When should I use it?

Use it for simple titles and names. Be careful with apostrophes and special words.

---

## 4. How does it work?

```python
print("python is FUN".title())       # Python Is Fun
print("3rd place".title())           # 3Rd Place   (digits start a "word" boundary)
print("they're here".title())        # They'Re Here   (apostrophe issue)
```

### Better for apostrophes

```python
import string
print(string.capwords("they're here"))     # They're Here
```

`string.capwords` splits on whitespace, capitalises each word and joins again.

### Check

```python
print("Hello World".istitle())
```

---

## 5. Syntax and rules

```text
str.title()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Heading

```python
print("introduction to python".title())
```

### Example 2: Names

```python
print("aSHA rAo".title())
```

### Example 3: Apostrophe fix

```python
import string
print(string.capwords("don't stop"))
```

### Example 4: Practice

Convert a list of messy names into title case.

---

## 8. Common mistakes

### Mistake 1: Using it on text with apostrophes

Gets `They'Re`.

### Mistake 2: Expecting small words (of, the) to stay lower case.

### Mistake 3: Expecting acronyms to stay

`NASA` becomes `Nasa`.

---

## 9. Edge cases

### 1. Letters after digits or symbols start new words.

### 2. `McDonald` becomes `Mcdonald`.

### 3. `string.capwords` is often better.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| capitalize() | First letter only |
| istitle() | Test |
| string.capwords | Alternative |
| upper() / lower() | Other cases |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can title-case text.
- [ ] I know the apostrophe issue.
