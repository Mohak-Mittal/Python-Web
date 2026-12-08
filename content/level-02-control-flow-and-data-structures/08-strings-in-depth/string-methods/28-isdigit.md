---
title: "isdigit()"
type: python-method
level: 2
topic: 8
tags: [isdigit]
---

## 1. What is it?

**`isdigit()` returns `True` if all characters are digits, including special digits like superscripts (`²`).**

```python
print("123".isdigit())
print("²".isdigit())
print("12.5".isdigit())
```

Output:

```text
True
True
False
```

---

## 2. Why does it exist?

It checks "digit-like" characters. It is broader than `isdecimal` and narrower than `isnumeric`.

---

## 3. When should I use it?

Use it for simple digit checks on plain ASCII data. Use `isdecimal` before `int()` when strictness matters.

---

## 4. How does it work?

```python
print("2025".isdigit())      # True
print("٣".isdigit())         # True
print("²³".isdigit())        # True (but int("²") fails)
print("1_000".isdigit())     # False
print("".isdigit())          # False
```

### Danger

```python
s = "²"
print(s.isdigit())           # True
# int(s)                     # ValueError
```

Use `isdecimal()` for text you will convert with `int()`.

---

## 5. Syntax and rules

```text
str.isdigit()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: PIN

```python
pin = "4821"
print(len(pin) == 4 and pin.isdigit())
```

### Example 2: Split digits

```python
print([int(c) for c in "2024" if c.isdigit()])
```

### Example 3: Mixed text

```python
print("abc123".isdigit(), "123".isdigit())
```

### Example 4: Practice

Check that every part of an IP address (split by `.`) is a digit string.

---

## 8. Common mistakes

### Mistake 1: Using `isdigit` before `int()`

Superscript digits pass but fail `int()`.

### Mistake 2: Expecting decimals or negatives to pass.

### Mistake 3: Forgetting empty strings.

---

## 9. Edge cases

### 1. Superscripts and circled digits count.

### 2. Fractions like `½` do not.

### 3. Whitespace fails.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isdecimal() | Strictest |
| isnumeric() | Broadest |
| int() | Conversion |
| str.isalnum() | Letters and digits |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `isdigit` appropriately.
- [ ] I use `isdecimal` before `int()`.
