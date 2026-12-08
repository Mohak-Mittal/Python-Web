---
title: "String Splitting"
type: python-concept
level: 2
topic: 8
tags: [string-splitting]
---

## 1. What is it?

**String splitting breaks one string into a list of smaller strings at separators.**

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

Data comes as text lines: CSV, words in a sentence, key=value pairs. Splitting turns them into usable pieces.

---

## 3. When should I use it?

Use `split()` for words, `split(sep)` for delimited data, `splitlines()` for lines, `partition()` for one split.

---

## 4. How does it work?

```python
s = "2025-08-05"
y, m, d = s.split("-")
print(int(y), int(m), int(d))
```

### Whitespace splitting

`split()` with no argument splits on any run of whitespace and drops empty parts.

```python
print("  a   b \n c ".split())     # ['a', 'b', 'c']
print("a,,b".split(","))           # ['a', '', 'b']
```

### Limit splits

```python
print("a b c d".split(" ", 2))     # ['a', 'b', 'c d']
print("a b c d".rsplit(" ", 1))    # ['a b c', 'd']
```

### Lines

```python
print("x\ny\nz".splitlines())      # ['x', 'y', 'z']
```

### Convert items

```python
nums = [int(x) for x in "4 8 15".split()]
print(nums)
```

---

## 5. Syntax and rules

```text
s.split(sep=None, maxsplit=-1)
s.rsplit(sep=None, maxsplit=-1)
s.splitlines(keepends=False)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Words

```python
print(len("python is fun".split()))
```

### Example 2: Key and value

```python
key, value = "name=Asha".split("=")
print(key, value)
```

### Example 3: CSV row

```python
row = "Asha,21,Delhi"
name, age, city = row.split(",")
print(name, age, city)
```

### Example 4: Practice

Split a sentence into words and print the longest one.

---

## 8. Common mistakes

### Mistake 1: Wrong unpack count

`ValueError`.

### Mistake 2: Expecting empty strings removed

Only `split()` with no argument removes them.

### Mistake 3: Splitting CSV with quotes

Use the `csv` module.

---

## 9. Edge cases

### 1. Empty string

`"".split()` is `[]`, `"".split(",")` is `['']`.

### 2. Empty separator

`ValueError`.

### 3. Always returns a list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| join() | The opposite |
| partition() | Split once |
| splitlines() | Lines |
| csv module | Real CSV parsing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split words, lines and delimited data.
- [ ] I can limit splits.
