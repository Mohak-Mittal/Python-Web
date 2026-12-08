---
title: "split()"
type: python-method
level: 2
topic: 8
tags: [split]
---

## 1. What is it?

**`split()` breaks a string into a list of parts at a separator.**

```python
print("a,b,c".split(","))
print("one two  three".split())
```

Output:

```text
['a', 'b', 'c']
['one', 'two', 'three']
```

---

## 2. Why does it exist?

Text data (words, CSV rows, key=value pairs) needs to be separated into pieces to work with.

---

## 3. When should I use it?

Use `split()` for words, `split(sep)` for delimited data, `splitlines()` for lines.

---

## 4. How does it work?

```python
print("a-b-c".split("-"))            # ['a', 'b', 'c']
print("a-b-c".split("-", 1))         # ['a', 'b-c']
print("  a   b ".split())             # ['a', 'b']  (any whitespace, no empty strings)
print("a,,b".split(","))             # ['a', '', 'b']
print("".split())                     # []
print("".split(","))                  # ['']
```

### Convert parts

```python
nums = [int(x) for x in "3 5 8".split()]
print(sum(nums))                      # 16
```

### Unpack

```python
y, m, d = "2025-08-05".split("-")
```

---

## 5. Syntax and rules

```text
str.split(sep=None, maxsplit=-1)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `sep` | Separator string (default: any whitespace) |
| `maxsplit` | Maximum splits (default all) |

Returns a list of strings.

---

## 7. My practical examples

### Example 1: Words

```python
print(len("python is fun".split()))
```

### Example 2: Key and value

```python
k, v = "name=Asha".split("=")
print(k, v)
```

### Example 3: CSV (simple)

```python
print("a,b,c".split(","))
```

### Example 4: Practice

Find the longest word in a sentence using `split()`.

---

## 8. Common mistakes

### Mistake 1: Empty separator

`ValueError`.

### Mistake 2: Wrong unpack count.

### Mistake 3: Splitting complicated CSV with `split`

Use the `csv` module.

---

## 9. Edge cases

### 1. `split()` vs `split(" ")` differ for multiple spaces.

### 2. Separator can be longer than one character.

### 3. Empty input behaves differently with and without separator.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| join() | The reverse |
| rsplit() / partition() | Variants |
| splitlines() | Lines |
| csv module | Real CSV |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split in all common ways.
- [ ] I handle edge cases.
