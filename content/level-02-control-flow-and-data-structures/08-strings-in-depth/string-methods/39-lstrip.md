---
title: "lstrip()"
type: python-method
level: 2
topic: 8
tags: [lstrip]
---

## 1. What is it?

**`lstrip()` removes whitespace (or chosen characters) from the left end of a string.**

```python
print("   hi  ".lstrip() + "|")
```

Output:

```text
hi  |
```

---

## 2. Why does it exist?

Leading spaces or zeros often need to go while the rest of the text stays.

---

## 3. When should I use it?

Use it to clean the start of text. Use `rstrip` for the end and `strip` for both.

---

## 4. How does it work?

```python
print("  abc".lstrip())              # abc
print("0007".lstrip("0"))            # 7
print("xxhixx".lstrip("x"))          # hixx
print("abcba".lstrip("ab"))          # cba  (set of characters!)
```

The argument is a **set of characters**, not a prefix string. Use `removeprefix` for exact text.

---

## 5. Syntax and rules

```text
str.lstrip([chars])
```

---

## 6. Parameters and return values

`chars` optional: characters to remove. Default is whitespace. Returns a new string.

---

## 7. My practical examples

### Example 1: Leading zeros

```python
print("000123".lstrip("0") or "0")
```

### Example 2: Indented lines

```python
for line in ["  a", "    b"]:
    print(line.lstrip())
```

### Example 3: Prompt marks

```python
print(">>> print(1)".lstrip("> "))
```

### Example 4: Practice

Remove leading `#` characters and spaces from a Markdown heading.

---

## 8. Common mistakes

### Mistake 1: Thinking the argument is a prefix

It is a character set.

### Mistake 2: Stripping all zeros from `"0"`

Gives an empty string.

### Mistake 3: Ignoring the result.

---

## 9. Edge cases

### 1. Stops at the first character not in the set.

### 2. Empty `chars` removes nothing.

### 3. Unicode whitespace is removed by default.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| rstrip() | Right end |
| strip() | Both ends |
| removeprefix() | Exact prefix |
| Whitespace Removal | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can trim the left end of text.
- [ ] I know the character-set rule.
