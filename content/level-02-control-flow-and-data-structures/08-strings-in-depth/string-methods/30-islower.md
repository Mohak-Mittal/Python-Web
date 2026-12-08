---
title: "islower()"
type: python-method
level: 2
topic: 8
tags: [islower]
---

## 1. What is it?

**`islower()` returns `True` if the string has at least one letter and all letters are lower case.**

```python
print("hello".islower())
print("Hello".islower())
print("123".islower())
```

Output:

```text
True
False
False
```

---

## 2. Why does it exist?

It lets you check case without writing a loop.

---

## 3. When should I use it?

Use it to detect lower-case text, validate input formats or decide whether to convert.

---

## 4. How does it work?

```python
print("abc def".islower())     # True (spaces ignored)
print("abc1".islower())        # True (digits ignored)
print("aBc".islower())         # False
print("".islower())            # False (needs at least one letter)
```

Non-letters do not affect the result, but there must be **at least one** cased letter.

---

## 5. Syntax and rules

```text
str.islower()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Email

```python
print("user@site.com".islower())
```

### Example 2: Check each word

```python
print([w for w in "this Is a Test".split() if w.islower()])
```

### Example 3: Digits only

```python
print("2024".islower())
```

### Example 4: Practice

Normalise input by lowering only when `islower()` is `False`.

---

## 8. Common mistakes

### Mistake 1: Expecting `True` for digits or empty strings.

### Mistake 2: Confusing with `lower()`

That converts.

### Mistake 3: Ignoring special characters.

---

## 9. Edge cases

### 1. Uncased scripts (like most CJK) return `False`.

### 2. Titlecase letters (e.g. `ǅ`) are not lower case.

### 3. Spaces and punctuation are ignored.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isupper() | Upper-case test |
| istitle() | Title-case test |
| lower() | Convert |
| swapcase() | Flip |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test case with `islower`.
- [ ] I know the empty/digit result.
