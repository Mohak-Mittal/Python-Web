---
title: "swapcase()"
type: python-method
level: 2
topic: 8
tags: [swapcase]
---

## 1. What is it?

**`swapcase()` returns a copy of the string with upper-case letters turned lower-case and lower-case letters turned upper-case.**

```python
print("Hello World".swapcase())
```

Output:

```text
hELLO wORLD
```

---

## 2. Why does it exist?

It quickly flips the case of text, useful for toggling and some puzzles.

---

## 3. When should I use it?

Use it for case toggling. It is rarely needed in everyday code.

---

## 4. How does it work?

```python
print("Python 3".swapcase())        # pYTHON 3
print("ABC".swapcase())            # abc
print("".swapcase())               # ''
```

Applying it twice does not always give the original (for special letters):

```python
print("ß".swapcase())              # SS
print("ß".swapcase().swapcase())   # ss
```

---

## 5. Syntax and rules

```text
str.swapcase()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Toggle

```python
word = "Python"
print(word.swapcase())
```

### Example 2: Fix caps lock typing

```python
typed = "hELLO wORLD"
print(typed.swapcase())
```

### Example 3: Count upper vs lower

```python
s = "AbCdE"
print(sum(c.isupper() for c in s), sum(c.islower() for c in s))
```

### Example 4: Practice

Fix a sentence typed with caps lock on by mistake.

---

## 8. Common mistakes

### Mistake 1: Assuming `s.swapcase().swapcase() == s` always

Special letters differ.

### Mistake 2: Ignoring the result.

### Mistake 3: Using it for normalising

Use `lower()` or `casefold()`.

---

## 9. Edge cases

### 1. Digits and symbols are unchanged.

### 2. Some letters change length.

### 3. Uncased scripts are unchanged.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| upper() / lower() | Whole-string case |
| title() / capitalize() | Other forms |
| isupper() / islower() | Tests |
| casefold() | For comparison |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can toggle case with `swapcase`.
- [ ] I know it is rarely the best tool.
