---
title: "isalnum()"
type: python-method
level: 2
topic: 8
tags: [isalnum]
---

## 1. What is it?

**`isalnum()` returns `True` if every character is a letter or a digit (and the string is not empty).**

```python
print("abc123".isalnum())
print("abc 123".isalnum())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Validating usernames, codes and identifiers often requires "letters and digits only".

---

## 3. When should I use it?

Use it to check simple alphanumeric input. Use `re` for more detailed rules.

---

## 4. How does it work?

```python
print("Python3".isalnum())    # True
print("hello!".isalnum())     # False (punctuation)
print("".isalnum())           # False (empty)
print("café2".isalnum())      # True (accented letters count)
print("٣".isalnum())          # True (non-ASCII digit)
```

It is `True` when each character satisfies `isalpha()` or `isdecimal()`, `isdigit()` or `isnumeric()`.

### ASCII-only check

```python
s = "abc123"
print(s.isalnum() and s.isascii())
```

---

## 5. Syntax and rules

```text
str.isalnum()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Username

```python
user = "asha21"
print("valid" if user.isalnum() else "invalid")
```

### Example 2: Filter characters

```python
print("".join(c for c in "a-b_c 1!" if c.isalnum()))
```

Output:

```text
abc1
```

### Example 3: Empty string

```python
print("".isalnum())
```

### Example 4: Practice

Check if a password has only letters and digits and is at least 8 characters long.

---

## 8. Common mistakes

### Mistake 1: Expecting spaces to count

They do not.

### Mistake 2: Forgetting the empty string is `False`.

### Mistake 3: Assuming ASCII only.

---

## 9. Edge cases

### 1. Unicode letters and digits count.

### 2. Underscore is not alphanumeric.

### 3. Superscript digits (`²`) count as `isdigit`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isalpha() | Letters only |
| isdigit() / isdecimal() / isnumeric() | Digits |
| isidentifier() | Valid names |
| re | Regular expressions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate alphanumeric text.
- [ ] I know the Unicode behaviour.
