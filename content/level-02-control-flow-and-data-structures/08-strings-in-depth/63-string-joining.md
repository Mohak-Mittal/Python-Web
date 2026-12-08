---
title: "String Joining"
type: python-concept
level: 2
topic: 8
tags: [string-joining]
---

## 1. What is it?

**String joining combines many strings into one, placing a separator between them.**

```python
print(", ".join(["red", "green", "blue"]))
```

Output:

```text
red, green, blue
```

---

## 2. Why does it exist?

It is the fast, clean way to build text from many parts, much better than repeated `+`.

---

## 3. When should I use it?

Use it to combine list items, rebuild text after `split`, and create CSV-like lines.

---

## 4. How does it work?

The **separator** calls `join` and the **iterable of strings** is the argument.

```python
print("-".join(["a", "b", "c"]))      # a-b-c
print("".join(["a", "b", "c"]))       # abc
print(" ".join("hello"))              # h e l l o
```

### Numbers must be converted

```python
nums = [1, 2, 3]
print(",".join(str(n) for n in nums))     # 1,2,3
# ",".join(nums)                          # TypeError
```

### Why it is fast

`join` calculates the final size once and copies each piece once. Repeated `+=` copies again and again.

### Reverse a split

```python
words = "to be or not".split()
print(" ".join(reversed(words)))
```

Output:

```text
not or be to
```

---

## 5. Syntax and rules

```text
separator.join(iterable_of_strings)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Path-like

```python
print("/".join(["usr", "local", "bin"]))
```

### Example 2: Sentence

```python
words = ["Python", "is", "fun"]
print(" ".join(words) + ".")
```

### Example 3: Lines

```python
print("\n".join(["one", "two"]))
```

### Example 4: Practice

Join the first letters of each word in a sentence to form an acronym.

---

## 8. Common mistakes

### Mistake 1: Putting the list first

`list.join(sep)` does not exist.

### Mistake 2: Non-strings in the list

`TypeError`.

### Mistake 3: Forgetting the separator

`"".join` has no gap.

---

## 9. Edge cases

### 1. Empty iterable gives `""`.

### 2. Single item

no separator is added.

### 3. Works with generators.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| split() | The opposite |
| String Concatenation | `+` and `+=` |
| str() | Convert numbers first |
| os.path.join | Safe file paths |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can join lists of strings and numbers.
- [ ] I use `join` instead of `+=` in loops.
