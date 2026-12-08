---
title: "str"
type: python-concept
level: 1
topic: 3
tags: [str]
---

## 1. What is it?

**`str` is the data type for text. A string is a sequence of characters.**

```python
name = "Asha"
sentence = 'Python is fun'
poem = '''Line one
Line two'''
```

Strings are **immutable**: you cannot change a character in place.

---

## 2. Why does it exist?

Text is everywhere: names, messages, files, web pages. Python's `str` stores text using Unicode, so it can hold any language and emoji.

---

## 3. When should I use it?

Use `str` for names, messages, file paths, user input, and any other readable data.

---

## 4. How does it work?

### Creating strings

```python
a = "double quotes"
b = 'single quotes'
c = "It's easy"            # quote inside different quotes
d = '''many
lines'''
```

### Indexing and slicing

```python
word = "python"
print(word[0])        # p
print(word[-1])       # n
print(word[1:4])      # yth
print(word[::-1])     # nohtyp
```

### Joining and repeating

```python
print("Py" + "thon")
print("ha" * 3)
```

Output:

```text
Python
hahaha
```

### Common methods

| Method | Example | Result |
|---|---|---|
| `upper()` | `"hi".upper()` | `"HI"` |
| `lower()` | `"HI".lower()` | `"hi"` |
| `strip()` | `"  a ".strip()` | `"a"` |
| `split()` | `"a b".split()` | `["a", "b"]` |
| `replace()` | `"cat".replace("c","b")` | `"bat"` |
| `find()` | `"hello".find("l")` | `2` |
| `startswith()` | `"abc".startswith("a")` | `True` |

### Length

```python
print(len("hello"))
```

Output:

```text
5
```

---

## 5. Syntax and rules

```text
str(object="")
```

Rules:

1. Strings can use `'` or `"`.
2. Index starts at 0; negative indexes count from the end.
3. Slicing is `[start:stop:step]` and stop is not included.
4. Strings are immutable; methods return new strings.

---

## 6. Parameters and return values

`str(x)` returns the text form of any object. It is what `print()` uses.

---

## 7. My practical examples

### Example 1: Clean user input

```python
raw = "   Asha  "
clean = raw.strip().title()
print(clean)
```

Output:

```text
Asha
```

### Example 2: Palindrome check

```python
word = "level"
print(word == word[::-1])
```

### Example 3: Count a letter

```python
text = "banana"
print(text.count("a"))
```

Output:

```text
3
```

### Example 4: Practice

Take a sentence, split it into words, and print the longest word.

---

## 8. Common mistakes

### Mistake 1: Trying to change a character

`s[0] = "X"` raises `TypeError`.

### Mistake 2: Forgetting methods return new strings

`s.upper()` alone does nothing visible.

### Mistake 3: Joining text and numbers with `+`

Convert with `str()` or use an f-string.

---

## 9. Edge cases

### 1. Index out of range

`"abc"[5]` raises `IndexError`, but a slice `"abc"[5:]` returns `""`.

### 2. Unicode length

Some visible symbols are made of several code points.

### 3. `+` in loops is slow

Use `"".join(parts)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Strings in Depth | Full level 02 topic on strings |
| Escape Sequences | Special characters |
| f-strings | Modern formatting |
| bytes | Raw binary data |
| Unicode | Character set behind str |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can index and slice strings.
- [ ] I can use common string methods.
- [ ] I know strings are immutable.
