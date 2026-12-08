---
title: "capitalize()"
type: python-method
level: 2
topic: 8
tags: [capitalize]
---

## 1. What is it?

**`capitalize()` returns a copy of the string with the first character in upper case and the rest in lower case.**

```python
print("pYTHON is fun".capitalize())
```

Output:

```text
Python is fun
```

---

## 2. Why does it exist?

Fixing the capitalisation of sentences and names is a common clean-up task.

---

## 3. When should I use it?

Use it to make a sentence or a single word start with a capital letter. Use `title()` to capitalise every word.

---

## 4. How does it work?

It changes the first character to upper case and **all other characters to lower case**.

```python
print("hello WORLD".capitalize())     # Hello world
print("123abc".capitalize())          # 123abc
print("".capitalize())                # '' (empty)
```

The original string is not changed.

### Capitalise only the first letter, keep the rest

```python
s = "iPhone rocks"
print(s[0].upper() + s[1:])           # IPhone rocks
```

---

## 5. Syntax and rules

```text
str.capitalize()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Sentence

```python
print("good MORNING".capitalize())
```

### Example 2: Clean names

```python
names = ["aSHA", "rAVI"]
print([n.capitalize() for n in names])
```

Output:

```text
['Asha', 'Ravi']
```

### Example 3: Non-letters first

```python
print("2nd place".capitalize())
```

Output:

```text
2nd place
```

### Example 4: Practice

Capitalise only the first letter of each sentence in `"hello. how are you? fine."`.

---

## 8. Common mistakes

### Mistake 1: Expecting other letters to stay

They become lower case.

### Mistake 2: Expecting every word capitalised

Use `title()`.

### Mistake 3: Ignoring the result

Strings are immutable.

---

## 9. Edge cases

### 1. If the first character is not a letter, nothing is capitalised.

### 2. Some ligatures and special letters use title case instead of upper case.

### 3. Empty string returns an empty string.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| title() | Capitalise each word |
| upper() / lower() | Whole-string case |
| swapcase() | Flip case |
| casefold() | Strong lower case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can fix sentence capitalisation.
- [ ] I know what `capitalize` lowers.
