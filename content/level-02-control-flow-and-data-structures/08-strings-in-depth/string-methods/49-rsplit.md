---
title: "rsplit()"
type: python-method
level: 2
topic: 8
tags: [rsplit]
---

## 1. What is it?

**`rsplit()` splits a string into a list, like `split()`, but when you limit the number of splits it works from the right.**

```python
print("a b c d".rsplit(" ", 1))
```

Output:

```text
['a b c', 'd']
```

---

## 2. Why does it exist?

When you want only the last part separated (not the first), splitting from the right is the right tool.

---

## 3. When should I use it?

Use `rsplit(sep, maxsplit)` to split off trailing parts. Without `maxsplit` it behaves like `split`.

---

## 4. How does it work?

```python
s = "a,b,c,d"
print(s.split(",", 1))      # ['a', 'b,c,d']
print(s.rsplit(",", 1))     # ['a,b,c', 'd']
print(s.rsplit(",", 2))     # ['a,b', 'c', 'd']
print(s.rsplit(","))        # ['a', 'b', 'c', 'd']
```

### File name and extension

```python
name, ext = "my.file.name.txt".rsplit(".", 1)
print(name, ext)       # my.file.name txt
```

---

## 5. Syntax and rules

```text
str.rsplit(sep=None, maxsplit=-1)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `sep` | Separator (default: whitespace) |
| `maxsplit` | Maximum number of splits |

Returns a list.

---

## 7. My practical examples

### Example 1: Last word

```python
print("hello big world".rsplit(" ", 1)[1])
```

### Example 2: Path

```python
folder, file = "a/b/c.txt".rsplit("/", 1)
print(folder, file)
```

### Example 3: Same as split

```python
print("1 2 3".rsplit() == "1 2 3".split())
```

### Example 4: Practice

Split `"first middle last"` into `"first middle"` and `"last"`.

---

## 8. Common mistakes

### Mistake 1: Expecting different results without `maxsplit`

Same as `split`.

### Mistake 2: Forgetting the list return type.

### Mistake 3: Unpacking with wrong counts.

---

## 9. Edge cases

### 1. The order of parts stays left to right.

### 2. Whitespace splitting drops empty strings.

### 3. `maxsplit=0` returns the whole string in a list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| split() | From the left |
| rpartition() | Tuple version |
| rfind() | Last position |
| splitlines() | Lines |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split from the right.
- [ ] I can separate extensions.
