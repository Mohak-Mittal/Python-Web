---
title: "String Immutability"
type: python-concept
level: 2
topic: 8
tags: [string-immutability]
---

## 1. What is it?

**String immutability means a string cannot be changed after it is created. Any "change" makes a new string.**

```python
s = "cat"
# s[0] = "b"        # TypeError: 'str' object does not support item assignment
s = "b" + s[1:]     # new string
print(s)            # bat
```

---

## 2. Why does it exist?

Immutable strings are safe to share, can be dictionary keys, and allow Python to optimise memory.

---

## 3. When should I use it?

Remember it whenever you edit text. Use methods that return new strings, or build a list of characters and join them.

---

## 4. How does it work?

### Methods return new strings

```python
s = "hello"
t = s.upper()
print(s, t)        # hello HELLO
```

The original `s` is unchanged.

### Identity changes

```python
a = "abc"
print(id(a))
a += "d"
print(id(a))       # different id
```

### Editing characters

```python
chars = list("hello")
chars[0] = "J"
print("".join(chars))      # Jello
```

Or use slicing/replace:

```python
s = "hello"
print("J" + s[1:])
print(s.replace("h", "J"))
```

### Why not `+=` in big loops

Each `+=` makes a new string, copying everything. Collect pieces in a list and `join` once.

---

## 5. Syntax and rules

```text
s = new_value        # rebinding is allowed
s[i] = ch            # not allowed
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Replace first letter

```python
word = "mat"
word = "c" + word[1:]
print(word)
```

### Example 2: Capitalise by hand

```python
name = "asha"
name = name[0].upper() + name[1:]
print(name)
```

### Example 3: Collect and join

```python
parts = []
for i in range(5):
    parts.append(str(i))
print("".join(parts))
```

### Example 4: Practice

Swap the first and last characters of a string.

---

## 8. Common mistakes

### Mistake 1: Calling a method and ignoring the result

`s.upper()` alone does nothing.

### Mistake 2: Item assignment

Raises `TypeError`.

### Mistake 3: Thinking the name is fixed

The name can point to a new string.

---

## 9. Edge cases

### 1. Interning

Equal small strings may share one object.

### 2. `bytearray` is the mutable cousin for bytes.

### 3. `del s[0]` also fails.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Immutable Data Types | General idea |
| list(s) / join | Edit via a list |
| replace() / slicing | Create modified copies |
| String Concatenation | Always makes new strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can edit text using new strings or lists.
- [ ] I always assign method results.
