---
title: "Raw Strings"
type: python-concept
level: 2
topic: 8
tags: [raw-strings]
---

## 1. What is it?

**A raw string treats backslashes as normal characters. You write it with an `r` before the quotes.**

```python
print("C:\new\table")      # \n and \t are special here
print(r"C:\new\table")     # shown exactly as typed
```

Output:

```text
C:
ew	able
C:\new\table
```

---

## 2. Why does it exist?

Windows paths and regular expressions are full of backslashes. Raw strings avoid doubling every one.

---

## 3. When should I use it?

Use them for regex patterns, Windows file paths and anything with many backslashes.

---

## 4. How does it work?

```python
print(r"\d+\.\d+")            # \d+\.\d+
print(len("\n"), len(r"\n"))   # 1 2
```

### Regex

```python
import re
print(re.findall(r"\d+", "a1b22"))        # ['1', '22']
```

### Limits

A raw string cannot end with an odd number of backslashes:

```python
# r"abc\"           # SyntaxError
print(r"abc" "\\")  # abc\
```

Quotes can still be escaped, but the backslash stays:

```python
print(r"He said \"hi\"")          # He said \"hi\"
```

### Other prefixes

`rb"..."` raw bytes, `rf"..."` raw f-string.

```python
name = "x"
print(rf"\d+{name}")
```

---

## 5. Syntax and rules

```text
r"text"    r'text'    r"""text"""    rb"bytes"    rf"{x}"
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Windows path

```python
path = r"C:\Users\Asha\notes.txt"
print(path)
```

### Example 2: Regex email-ish

```python
import re
print(bool(re.match(r"\w+@\w+\.com", "asha@site.com")))
```

### Example 3: Compare lengths

```python
print(len("a\tb"), len(r"a\tb"))
```

Output:

```text
3 4
```

### Example 4: Practice

Write a raw string for the path `D:\data\new\temp` and print it.

---

## 8. Common mistakes

### Mistake 1: Ending with a single backslash

`SyntaxError`.

### Mistake 2: Expecting escapes to work

`r"\n"` is two characters.

### Mistake 3: Using raw strings for user paths

Prefer `pathlib`.

---

## 9. Edge cases

### 1. Raw strings are still normal `str` objects.

### 2. `\'` in a raw string keeps the backslash.

### 3. Raw f-strings need care with braces.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Escape Sequences | What raw strings turn off |
| re module | Common use |
| pathlib | Paths without backslash trouble |
| String Creation | Prefixes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write regex patterns and paths as raw strings.
- [ ] I know the trailing backslash rule.
