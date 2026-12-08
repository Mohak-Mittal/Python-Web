---
title: "isnumeric()"
type: python-method
level: 2
topic: 8
tags: [isnumeric]
---

## 1. What is it?

**`isnumeric()` returns `True` if every character has a numeric meaning: digits, fractions, superscripts, Roman numerals and numbers from other scripts.**

```python
print("123".isnumeric())
print("½".isnumeric())
print("12.5".isnumeric())
```

Output:

```text
True
True
False
```

---

## 2. Why does it exist?

It is the broadest number test. It identifies characters that represent numeric values, even if `int()` cannot convert them.

---

## 3. When should I use it?

Use it to find any numeric characters in international text. Use `isdecimal` when you plan to call `int()`.

---

## 4. How does it work?

```python
print("²".isnumeric())        # True
print("Ⅷ".isnumeric())        # True (Roman numeral)
print("三".isnumeric())        # True (Chinese 3)
print("-1".isnumeric())       # False
print("1.5".isnumeric())      # False
```

### Order of strictness

`isdecimal()` ⊂ `isdigit()` ⊂ `isnumeric()`.

### Get the value

```python
import unicodedata
print(unicodedata.numeric("½"))    # 0.5
print(unicodedata.numeric("三"))    # 3.0
```

---

## 5. Syntax and rules

```text
str.isnumeric()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Compare tests

```python
for s in ["5", "²", "½", "三"]:
    print(s, s.isdecimal(), s.isdigit(), s.isnumeric())
```

### Example 2: Value of a fraction

```python
import unicodedata
print(unicodedata.numeric("¾"))
```

Output:

```text
0.75
```

### Example 3: Safe int

```python
s = "42"
print(int(s) if s.isdecimal() else "not a plain number")
```

### Example 4: Practice

Find all numeric characters in a multilingual string.

---

## 8. Common mistakes

### Mistake 1: Using it before `int()`

Many numeric characters fail `int()`.

### Mistake 2: Expecting decimals and negatives to pass.

### Mistake 3: Confusing the three tests.

---

## 9. Edge cases

### 1. `True` for Roman numerals and CJK numbers.

### 2. Empty string is `False`.

### 3. `unicodedata.numeric` gives the value.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isdecimal() | Strictest |
| isdigit() | Middle |
| unicodedata.numeric() | Numeric value |
| int() / float() | Conversion |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the three tests.
- [ ] I use the right test for the job.
