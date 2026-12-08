---
title: "String Creation"
type: python-concept
level: 2
topic: 8
tags: [string-creation]
---

## 1. What is it?

**String creation means making `str` values in your code. Python offers several ways.**

```python
a = 'single quotes'
b = "double quotes"
c = '''triple
quoted'''
d = str(123)          # "123"
e = "ab" "cd"         # adjacent literals -> "abcd"
```

---

## 2. Why does it exist?

Text appears everywhere. Different quote styles let you include quotes inside text and write multi-line text easily.

---

## 3. When should I use it?

Use single or double quotes for normal text, triple quotes for multi-line text and docstrings, `str()` to convert other values, and prefixes (`r`, `f`, `b`) for special strings.

---

## 4. How does it work?

### Quotes

```python
print("It's easy")             # double quotes allow '
print('He said "Hi"')          # single quotes allow "
print('It\'s also fine')       # escape with backslash
```

### Triple quotes keep line breaks

```python
poem = """Roses are red,
Violets are blue"""
print(poem)
```

### Prefixes

| Prefix | Meaning | Example |
|---|---|---|
| `r` | raw (no escapes) | `r"C:\new"` |
| `f` | formatted | `f"{1+1}"` |
| `b` | bytes | `b"abc"` |
| `u` | unicode (default in Python 3) | `u"hi"` |

### Converting

```python
print(str(3.5), str(True), str([1, 2]))
```

Output:

```text
3.5 True [1, 2]
```

### Other builders

```python
print("-" * 5)                 # repetition
print(" ".join(["a", "b"]))    # join
print("".join(["x", "y"]))
```

---

## 5. Syntax and rules

```text
'text'    "text"    '''text'''    """text"""
r"raw"    f"{value}"    b"bytes"
str(object)
```

---

## 6. Parameters and return values

`str(object="")` returns the text form of an object. `str(bytes_obj, encoding)` decodes bytes.

---

## 7. My practical examples

### Example 1: Quotes inside

```python
print("She said, 'Hello!'")
```

### Example 2: Multi-line

```python
msg = """Dear Asha,
Welcome!"""
print(msg)
```

### Example 3: From other types

```python
age = 20
print("Age: " + str(age))
```

### Example 4: Practice

Create a string that contains both kinds of quotes.

---

## 8. Common mistakes

### Mistake 1: Unmatched quotes

`SyntaxError`.

### Mistake 2: Mixing quote kinds

`'abc"` fails.

### Mistake 3: Forgetting `str()` when joining numbers

`TypeError`.

---

## 9. Edge cases

### 1. Empty string

`""` is valid and falsy.

### 2. No char type

One character is a string of length 1.

### 3. Implicit joining

Needs only whitespace between literals.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Raw Strings | `r"..."` |
| Multiline Strings | Triple quotes |
| F-Strings | Formatted strings |
| Escape Sequences | `\n`, `\t` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create strings in all main ways.
- [ ] I can handle quotes inside text.
