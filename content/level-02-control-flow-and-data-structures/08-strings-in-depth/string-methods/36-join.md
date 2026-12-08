---
title: "join()"
type: python-method
level: 2
topic: 8
tags: [join]
---

## 1. What is it?

**`join()` combines the items of an iterable of strings into one string, using the string it is called on as the separator.**

```python
print("-".join(["a", "b", "c"]))
```

Output:

```text
a-b-c
```

---

## 2. Why does it exist?

It is the correct and fastest way to build text from many pieces.

---

## 3. When should I use it?

Use it to build sentences, lines, paths and CSV rows from lists.

---

## 4. How does it work?

```python
words = ["Python", "is", "fun"]
print(" ".join(words))              # Python is fun
print("".join(words))               # Pythonisfun
print(", ".join(str(n) for n in [1, 2, 3]))     # 1, 2, 3
print("\n".join(["line1", "line2"]))
```

### Rules

1. All items must be strings.
2. The separator goes **between** items, not at the ends.
3. Works with any iterable, including generators and dictionaries (keys).

```python
print("-".join({"a": 1, "b": 2}))     # a-b
```

### Why it is fast

`join` computes the total size once, then copies each piece one time.

---

## 5. Syntax and rules

```text
separator.join(iterable)
```

---

## 6. Parameters and return values

`iterable` must contain only `str` items; otherwise `TypeError`. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Sentence from list

```python
print(" ".join(["the", "quick", "fox"]) + ".")
```

### Example 2: Reverse words

```python
print(" ".join("one two three".split()[::-1]))
```

### Example 3: CSV row

```python
row = [1, "Asha", 21]
print(",".join(map(str, row)))
```

### Example 4: Practice

Join the characters of a string with dashes: `"abc"` → `"a-b-c"`.

---

## 8. Common mistakes

### Mistake 1: Joining numbers directly

Convert with `str`.

### Mistake 2: Calling `join` on the list

It is a string method.

### Mistake 3: Using `+=` in loops

Slow for large data.

---

## 9. Edge cases

### 1. Empty iterable returns `""`.

### 2. One item returns that item.

### 3. Bytes use `b"".join`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| split() | The opposite |
| String Joining | Overview note |
| str() | Convert items |
| os.path.join | Paths |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can join lists into text.
- [ ] I avoid `+=` in loops.
