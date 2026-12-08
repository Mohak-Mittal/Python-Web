---
title: "Whitespace Removal"
type: python-concept
level: 2
topic: 8
tags: [whitespace-removal]
---

## 1. What is it?

**Whitespace removal trims spaces, tabs and new lines from the ends of a string (or removes them from inside).**

```python
print("  hello  ".strip())
print("xxhixx".strip("x"))
```

Output:

```text
hello
hi
```

---

## 2. Why does it exist?

User input and files often have extra spaces or new lines that break comparisons.

---

## 3. When should I use it?

Clean input with `strip()`, trim only one side with `lstrip()` / `rstrip()`, and remove inner spaces with `replace` or `split/join`.

---

## 4. How does it work?

| Method | Removes |
|---|---|
| `strip()` | both ends |
| `lstrip()` | left end |
| `rstrip()` | right end |

By default, whitespace characters: space, `\t`, `\n`, `\r`, etc.

```python
s = "  \t Hi there \n"
print(repr(s.strip()))        # 'Hi there'
print(repr(s.lstrip()))       # 'Hi there \n'
print(repr(s.rstrip()))       # '  \t Hi there'
```

### Remove specific characters

```python
print("***hi***".strip("*"))        # hi
print("123abc321".strip("123"))     # abc
```

The argument is a **set of characters**, not a prefix text.

### Collapse inner whitespace

```python
text = "a   b \n c"
print(" ".join(text.split()))       # a b c
```

---

## 5. Syntax and rules

```text
s.strip([chars])
s.lstrip([chars])
s.rstrip([chars])
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Clean input

```python
name = input("Name: ").strip()
```

### Example 2: Read lines

```python
lines = ["a\n", "b\n"]
print([ln.rstrip("\n") for ln in lines])
```

### Example 3: Normalise spaces

```python
print(" ".join("  too   many   spaces ".split()))
```

### Example 4: Practice

Remove leading zeros from `"000745"` using `lstrip`.

---

## 8. Common mistakes

### Mistake 1: Thinking `strip("abc")` removes the word

It removes any of those characters.

### Mistake 2: Expecting inner spaces removed

Only ends are trimmed.

### Mistake 3: Ignoring the result

Strings are immutable.

---

## 9. Edge cases

### 1. Unicode whitespace is also removed.

### 2. `strip("")` removes nothing.

### 3. For prefix/suffix text use `removeprefix`/`removesuffix`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| strip() / lstrip() / rstrip() | Method notes |
| Prefix and Suffix | removeprefix, removesuffix |
| split() | Collapses whitespace |
| replace() | Remove inner characters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can clean text with `strip` methods.
- [ ] I know the argument is a character set.
