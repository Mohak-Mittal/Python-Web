---
title: "String Indexing"
type: python-concept
level: 2
topic: 8
tags: [string-indexing]
---

## 1. What is it?

**String indexing means reading one character by its position using square brackets.**

```python
word = "python"
print(word[0])
print(word[3])
```

Output:

```text
p
h
```

---

## 2. Why does it exist?

To work with text you often need a particular character: the first letter, the last digit, or the nth symbol.

---

## 3. When should I use it?

Use indexing to read a single character. Use slicing to read a range.

---

## 4. How does it work?

Each character has a position (index):

```text
 p  y  t  h  o  n
 0  1  2  3  4  5      positive index
-6 -5 -4 -3 -2 -1      negative index
```

```python
s = "python"
print(s[0], s[5])        # p n
print(s[-1], s[-6])      # n p
print(len(s))            # 6
print(s[len(s) - 1])     # n  (last character)
```

### Out of range

```python
# s[10]      # IndexError: string index out of range
```

### Result is a string

```python
print(type(s[0]))        # <class 'str'>
```

### Read only

```python
# s[0] = "P"     # TypeError: strings are immutable
```

---

## 5. Syntax and rules

```text
string[index]
```

Valid indexes are `-len(s)` to `len(s) - 1`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: First and last letter

```python
name = "Asha"
print(name[0], name[-1])
```

Output:

```text
A a
```

### Example 2: Every character with its index

```python
for i in range(len("cat")):
    print(i, "cat"[i])
```

### Example 3: Middle character

```python
s = "level"
print(s[len(s) // 2])
```

Output:

```text
v
```

### Example 4: Practice

Print the first and last character of any input, and handle an empty string safely.

---

## 8. Common mistakes

### Mistake 1: Starting from 1

Indexes start at 0.

### Mistake 2: Using an index equal to `len(s)`

`IndexError`.

### Mistake 3: Trying to assign

Strings are immutable.

---

## 9. Edge cases

### 1. Empty string

Any index raises `IndexError`.

### 2. Slices never raise out-of-range errors.

### 3. Non-integer index

`TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positive Indexing | From the start |
| Negative Indexing | From the end |
| String Slicing | Ranges |
| String Immutability | No assignment |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read characters by index.
- [ ] I can use positive and negative indexes.
