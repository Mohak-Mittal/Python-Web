---
title: "count()"
type: python-method
level: 2
topic: 8
tags: [count]
---

## 1. What is it?

**`count()` returns how many times a substring appears in a string without overlapping.**

```python
print("banana".count("a"))
print("banana".count("an"))
```

Output:

```text
3
2
```

---

## 2. Why does it exist?

Counting letters, words or markers is one of the most common text tasks.

---

## 3. When should I use it?

Use it for frequency checks of a known substring. For all characters at once use `collections.Counter`.

---

## 4. How does it work?

```python
s = "to be or not to be"
print(s.count("be"))         # 2
print(s.count("o"))          # 4
print(s.count("z"))          # 0
print(s.count(""))           # len(s) + 1
```

### Range

```python
print("banana".count("a", 2))        # 2 (from index 2)
print("banana".count("a", 2, 4))     # 1 (indexes 2 and 3)
```

### No overlaps

```python
print("aaaa".count("aa"))            # 2
```

### Case matters

```python
print("Apple".count("a"), "Apple".lower().count("a"))    # 0 1
```

---

## 5. Syntax and rules

```text
str.count(sub[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `sub` | Substring to count |
| `start`, `end` | Optional slice bounds |

Returns an `int`.

---

## 7. My practical examples

### Example 1: Vowels

```python
text = "education"
print(sum(text.count(v) for v in "aeiou"))
```

### Example 2: Words

```python
sentence = "the cat and the hat"
print(sentence.split().count("the"))
```

### Example 3: Lines

```python
print("a\nb\nc".count("\n") + 1)
```

### Example 4: Practice

Count how many times `"ab"` appears in `"ababab"`.

---

## 8. Common mistakes

### Mistake 1: Expecting overlapping matches

Not counted.

### Mistake 2: Counting words with `count`

It also matches parts of words.

### Mistake 3: Forgetting case.

---

## 9. Edge cases

### 1. `count("")` gives `len(s) + 1`.

### 2. Slice bounds follow slicing rules.

### 3. For many characters, `Counter` is faster to write.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| find() / index() | Positions |
| Counter | Count all items |
| List count() | Same name for lists |
| String Searching | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can count substrings.
- [ ] I know about overlap and case.
