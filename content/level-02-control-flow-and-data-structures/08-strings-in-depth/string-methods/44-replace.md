---
title: "replace()"
type: python-method
level: 2
topic: 8
tags: [replace]
---

## 1. What is it?

**`replace()` returns a copy of the string with every occurrence of one substring replaced by another.**

```python
print("I like cats".replace("cats", "dogs"))
```

Output:

```text
I like dogs
```

---

## 2. Why does it exist?

Fixing, cleaning and templating text all rely on replacing pieces of it.

---

## 3. When should I use it?

Use it for fixed text replacement. Use `translate` for many single characters and `re.sub` for patterns.

---

## 4. How does it work?

```python
s = "banana"
print(s.replace("a", "o"))        # bonono
print(s.replace("a", "o", 2))     # bonona
print(s.replace("a", ""))         # bnn (delete)
print(s.replace("", "-"))         # -b-a-n-a-n-a-
print(s)                          # banana (unchanged)
```

Replacement is left to right and does not overlap:

```python
print("aaa".replace("aa", "b"))   # ba
```

---

## 5. Syntax and rules

```text
str.replace(old, new[, count])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `old` | Text to find |
| `new` | Text to put in |
| `count` | Maximum replacements (default all) |

Returns a new `str`.

---

## 7. My practical examples

### Example 1: Spaces to underscores

```python
print("my file name".replace(" ", "_"))
```

### Example 2: Several replacements

```python
text = "a-b_c"
for ch in "-_":
    text = text.replace(ch, " ")
print(text)
```

### Example 3: Limit

```python
print("one one one".replace("one", "two", 1))
```

### Example 4: Practice

Mask all digits of a card number except the last four.

---

## 8. Common mistakes

### Mistake 1: Ignoring the return value.

### Mistake 2: Case sensitivity

`"A"` is not `"a"`.

### Mistake 3: Replacing inside words

`"cat"` also matches `"concatenate"`.

---

## 9. Edge cases

### 1. Empty `old` inserts between every character.

### 2. `count=0` does nothing.

### 3. Does not support patterns.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| translate() | Many single characters |
| re.sub() | Patterns |
| String Replacing | Overview |
| removeprefix() / removesuffix() | Edges |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can replace, delete and limit.
- [ ] I know alternatives for patterns.
