---
title: "expandtabs()"
type: python-method
level: 2
topic: 8
tags: [expandtabs]
---

## 1. What is it?

**`expandtabs()` replaces tab characters with spaces so the text lines up in columns.**

```python
print("a\tb\tc".expandtabs(4))
```

Output:

```text
a   b   c
```

---

## 2. Why does it exist?

Tabs display differently in different programs. Replacing them with spaces gives a predictable layout.

---

## 3. When should I use it?

Use it to normalise tab-separated text or align simple columns.

---

## 4. How does it work?

Tab stops are at multiples of `tabsize` (default 8). Each tab moves the text to the next stop.

```python
s = "ab\tc"
print(s.expandtabs(4))      # 'ab  c'  (tab fills up to column 4)
print("abcd\te".expandtabs(4))   # 'abcd    e'
print(s.expandtabs(1))      # 'ab c'
```

### Table

```python
rows = ["name\tage", "Asha\t21", "Ravi\t25"]
for r in rows:
    print(r.expandtabs(8))
```

### New lines reset the column

```python
print("a\tb\nxx\tc".expandtabs(4))
```

---

## 5. Syntax and rules

```text
str.expandtabs(tabsize=8)
```

---

## 6. Parameters and return values

`tabsize` is the distance between tab stops. Returns a new string.

---

## 7. My practical examples

### Example 1: Default size

```python
print(repr("x\ty".expandtabs()))
```

Output:

```text
'x       y'
```

### Example 2: Size 4

```python
print(repr("ab\tcd".expandtabs(4)))
```

### Example 3: Count spaces

```python
print(len("\t".expandtabs(8)))
```

### Example 4: Practice

Format three tab-separated lines with `expandtabs(10)`.

---

## 8. Common mistakes

### Mistake 1: Thinking a tab is a fixed number of spaces

It aligns to tab stops.

### Mistake 2: Not resetting after new lines.

### Mistake 3: Expecting it to modify the original string.

---

## 9. Edge cases

### 1. `tabsize=0` removes tabs.

### 2. Wide characters may misalign output.

### 3. Carriage return `\r` also resets the column.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Alignment | Other alignment tools |
| ljust() / rjust() | Pad text |
| Whitespace Removal | Trim spaces |
| Escape Sequences | `\t` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can expand tabs to spaces.
- [ ] I understand tab stops.
