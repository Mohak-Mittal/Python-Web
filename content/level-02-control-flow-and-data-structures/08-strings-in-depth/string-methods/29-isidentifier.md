---
title: "isidentifier()"
type: python-method
level: 2
topic: 8
tags: [isidentifier]
---

## 1. What is it?

**`isidentifier()` returns `True` if the string is a valid Python name (letters, digits, underscores; not starting with a digit).**

```python
print("name_1".isidentifier())
print("1name".isidentifier())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Programs that create variable names, class names or keys from text need to check validity.

---

## 3. When should I use it?

Use it with the `keyword` module to check if text could be a variable name.

---

## 4. How does it work?

```python
import keyword

def valid_name(s):
    return s.isidentifier() and not keyword.iskeyword(s)

print(valid_name("total"))     # True
print(valid_name("for"))       # False (keyword)
print(valid_name("my-var"))    # False
print("_x".isidentifier())     # True
print("π".isidentifier())      # True (Unicode letters)
print("".isidentifier())       # False
```

`isidentifier()` does **not** check for keywords: `"class".isidentifier()` is `True`.

---

## 5. Syntax and rules

```text
str.isidentifier()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Filter names

```python
words = ["a1", "2b", "_c", "d-e"]
print([w for w in words if w.isidentifier()])
```

Output:

```text
['a1', '_c']
```

### Example 2: Keyword check

```python
import keyword
print("class".isidentifier(), keyword.iskeyword("class"))
```

### Example 3: Dynamic attribute names

```python
name = "score"
if name.isidentifier():
    setattr(type("Obj", (), {}), name, 10)
```

### Example 4: Practice

Convert `"my var-name"` into a valid identifier by replacing bad characters with `_`.

---

## 8. Common mistakes

### Mistake 1: Forgetting keywords

Also use `keyword.iskeyword`.

### Mistake 2: Assuming spaces are allowed.

### Mistake 3: Expecting `False` for Unicode names

Non-ASCII letters are valid.

---

## 9. Edge cases

### 1. Names are normalised by Python before comparing.

### 2. Soft keywords (`match`) pass and are usable.

### 3. Dunder names are valid identifiers.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Identifiers | Naming rules |
| Keywords | Reserved words |
| keyword module | `iskeyword` |
| setattr() | Dynamic attributes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate names with `isidentifier` and `keyword`.
- [ ] I know it ignores keywords.
