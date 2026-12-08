---
title: "splitlines()"
type: python-method
level: 2
topic: 8
tags: [splitlines]
---

## 1. What is it?

**`splitlines()` splits a string at line boundaries and returns a list of lines.**

```python
print("one\ntwo\nthree".splitlines())
```

Output:

```text
['one', 'two', 'three']
```

---

## 2. Why does it exist?

Text from files and the web contains line breaks in different styles (`\n`, `\r\n`, `\r`). `splitlines` handles them all.

---

## 3. When should I use it?

Use it for multi-line text, log files and pasted data. Use `split("\n")` only if you control the format.

---

## 4. How does it work?

```python
text = "a\nb\r\nc\rd"
print(text.splitlines())                 # ['a', 'b', 'c', 'd']
print("a\nb\n".splitlines())            # ['a', 'b']  (no empty last item)
print("a\nb\n".split("\n"))            # ['a', 'b', '']
print("a\nb\n".splitlines(keepends=True))   # ['a\n', 'b\n']
print("".splitlines())                   # []
```

It also splits on other boundaries such as `\v`, `\f`, `\x1c`-`\x1e`, `\x85`, `\u2028` and `\u2029`.

---

## 5. Syntax and rules

```text
str.splitlines(keepends=False)
```

---

## 6. Parameters and return values

`keepends=True` keeps the line break characters in each item. Returns a list.

---

## 7. My practical examples

### Example 1: Number the lines

```python
for i, line in enumerate("a\nb\nc".splitlines(), 1):
    print(i, line)
```

### Example 2: Count lines

```python
print(len("x\ny\nz\n".splitlines()))
```

Output:

```text
3
```

### Example 3: Clean file text

```python
text = "  one  \n two \n"
print([ln.strip() for ln in text.splitlines()])
```

### Example 4: Practice

Remove blank lines from a multi-line string.

---

## 8. Common mistakes

### Mistake 1: Using `split("\n")`

Misses `\r\n` and leaves a trailing empty string.

### Mistake 2: Expecting an empty last item.

### Mistake 3: Forgetting `keepends`.

---

## 9. Edge cases

### 1. Empty string returns `[]`.

### 2. A single trailing newline does not create an empty item.

### 3. Unicode line separators also split.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| split() | General splitting |
| join() | Rebuild with `\n` |
| Multiline Strings | Triple quotes |
| open() / readlines() | File lines |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split text into lines safely.
- [ ] I know the trailing-newline rule.
