---
title: "String Repetition"
type: python-concept
level: 2
topic: 8
tags: [string-repetition]
---

## 1. What is it?

**String repetition uses `*` to repeat a string a number of times.**

```python
print("ha" * 3)
print("-" * 10)
```

Output:

```text
hahaha
----------
```

---

## 2. Why does it exist?

It is a quick way to draw lines, indent text and build patterns.

---

## 3. When should I use it?

Use it for separators, borders, padding and test data.

---

## 4. How does it work?

```python
print("=" * 20)
print("ab" * 2 + "!")          # abab!
print("a" * 0)                 # '' (empty)
print("a" * -3)                # '' (empty)
print(3 * "x")                 # xxx (either order)
```

### Patterns

```python
for i in range(1, 5):
    print("*" * i)
```

Output:

```text
*
**
***
****
```

### Indent

```python
depth = 2
print("  " * depth + "item")
```

### Needs an integer

```python
# "a" * 2.5      # TypeError
```

---

## 5. Syntax and rules

```text
string * n
n * string
string *= n
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Title box

```python
title = "REPORT"
print("+" + "-" * (len(title) + 2) + "+")
print("| " + title + " |")
print("+" + "-" * (len(title) + 2) + "+")
```

### Example 2: Triangle (centred)

```python
for i in range(1, 4):
    print(" " * (3 - i) + "*" * (2 * i - 1))
```

### Example 3: Initial list

```python
zeros = "0" * 5
print(zeros)
```

### Example 4: Practice

Print a chessboard row `"# # # # "` using repetition.

---

## 8. Common mistakes

### Mistake 1: Using floats

`TypeError`.

### Mistake 2: Two strings

`"a" * "b"` is invalid.

### Mistake 3: Giant repeats

May exhaust memory.

---

## 9. Edge cases

### 1. Zero or negative gives an empty string.

### 2. Works on lists too (`[0] * 3`) but beware shared references.

### 3. Operator precedence

`*` before `+`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Concatenation | `+` |
| List Repetition | `[0] * n` |
| ljust / center | Padding tools |
| Arithmetic Operators | `*` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build lines and patterns with `*`.
- [ ] I know the type rules.
