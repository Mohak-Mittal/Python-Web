---
title: "isspace()"
type: python-method
level: 2
topic: 8
tags: [isspace]
---

## 1. What is it?

**`isspace()` returns `True` if the string has at least one character and all characters are whitespace (space, tab, new line, etc.).**

```python
print("   ".isspace())
print("a b".isspace())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Detecting blank lines and empty input is a common task.

---

## 3. When should I use it?

Use it to skip empty lines, check for blank input or validate that text has content.

---

## 4. How does it work?

```python
print(" \t\n".isspace())       # True
print("".isspace())            # False (empty)
print(" a ".isspace())         # False
print("\u00a0".isspace())      # True (no-break space)
```

### Blank line test

```python
lines = ["hello", "   ", "", "world"]
print([ln for ln in lines if not ln.isspace() and ln])
```

Output:

```text
['hello', 'world']
```

Simpler: `if not ln.strip():` also catches empty and blank lines.

---

## 5. Syntax and rules

```text
str.isspace()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Skip blank lines

```python
for line in ["a", " ", "b"]:
    if line.isspace():
        continue
    print(line)
```

### Example 2: Valid input

```python
name = "   "
print("empty name" if not name.strip() else "ok")
```

### Example 3: Count spaces

```python
print(sum(c.isspace() for c in "a b  c"))
```

Output:

```text
3
```

### Example 4: Practice

Check whether a string is empty or only whitespace using two different ways.

---

## 8. Common mistakes

### Mistake 1: Expecting `True` for empty strings

It is `False`.

### Mistake 2: Using it on text with words.

### Mistake 3: Forgetting Unicode whitespace.

---

## 9. Edge cases

### 1. Includes tab, new line, carriage return, form feed, vertical tab.

### 2. Includes many Unicode spaces.

### 3. Zero-width space is not whitespace.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| strip() | Remove whitespace |
| isprintable() | Printable test |
| split() | Splits on whitespace |
| Whitespace Removal | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can detect blank strings.
- [ ] I know the empty-string result.
