---
title: "String Replacing"
type: python-concept
level: 2
topic: 8
tags: [string-replacing]
---

## 1. What is it?

**String replacing means creating a new string where some text is swapped for other text.**

```python
print("I like cats".replace("cats", "dogs"))
```

Output:

```text
I like dogs
```

---

## 2. Why does it exist?

Cleaning data, fixing typos and templating text need replacements.

---

## 3. When should I use it?

Use `replace()` for fixed text, `translate()` for many single-character swaps, `re.sub()` for patterns.

---

## 4. How does it work?

```python
s = "banana"
print(s.replace("a", "o"))       # bonono
print(s.replace("a", "o", 2))    # bonona  (only first 2)
print(s.replace("an", ""))       # ba      (remove)
print(s)                         # banana  (unchanged)
```

### Chain several

```python
text = "a-b_c d"
for ch in "-_ ":
    text = text.replace(ch, "")
print(text)          # abcd
```

### Translate for many characters

```python
table = str.maketrans("-_ ", "   ")
print("a-b_c d".translate(table))
```

### Regular expressions for patterns

```python
import re
print(re.sub(r"\d+", "#", "a1b22c"))      # a#b#c
```

---

## 5. Syntax and rules

```text
s.replace(old, new[, count])
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Remove spaces

```python
print("a b c".replace(" ", ""))
```

### Example 2: Template

```python
tpl = "Hello NAME"
print(tpl.replace("NAME", "Asha"))
```

### Example 3: Normalise line endings

```python
print("a\r\nb".replace("\r\n", "\n"))
```

### Example 4: Practice

Replace all vowels in a sentence with `*`.

---

## 8. Common mistakes

### Mistake 1: Ignoring the result

`s.replace(...)` alone changes nothing.

### Mistake 2: Overlapping needs

`replace` handles non-overlapping text only.

### Mistake 3: Case sensitivity

`replace("A", ...)` does not touch `a`.

---

## 9. Edge cases

### 1. Empty `old` inserts `new` between every character.

### 2. `count=0` makes no replacement.

### 3. Replacing with the same text returns an equal string.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| replace() | Method note |
| translate() | Multi-character swaps |
| re.sub() | Pattern replacement |
| String Immutability | Why a new string is returned |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can replace, remove and limit replacements.
- [ ] I know alternatives for patterns.
