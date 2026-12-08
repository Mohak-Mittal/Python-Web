---
title: "rpartition()"
type: python-method
level: 2
topic: 8
tags: [rpartition]
---

## 1. What is it?

**`rpartition()` splits a string at the last occurrence of a separator and returns a tuple (before, separator, after).**

```python
print("a.b.c".rpartition("."))
```

Output:

```text
('a.b', '.', 'c')
```

---

## 2. Why does it exist?

Splitting at the last separator is common for file extensions, last path items and "last name" splits.

---

## 3. When should I use it?

Use it when the final separator matters. Use `partition` for the first.

---

## 4. How does it work?

```python
print("path/to/file.txt".rpartition("/"))     # ('path/to', '/', 'file.txt')
print("abc".rpartition("-"))                  # ('', '', 'abc')
```

If the separator is not found you get `("", "", whole_string)`.

```python
folder, sep, name = "docs/readme.md".rpartition("/")
print(name)                  # readme.md
```

---

## 5. Syntax and rules

```text
str.rpartition(sep)
```

---

## 6. Parameters and return values

`sep` must be non-empty. Returns a tuple `(head, sep, tail)`.

---

## 7. My practical examples

### Example 1: Extension

```python
base, dot, ext = "archive.tar.gz".rpartition(".")
print(base, ext)
```

Output:

```text
archive.tar gz
```

### Example 2: Last word

```python
print("to be or not".rpartition(" ")[2])
```

### Example 3: Not found

```python
print("hello".rpartition(","))
```

### Example 4: Practice

Split an email at the last `@`.

---

## 8. Common mistakes

### Mistake 1: Expecting `partition` behaviour for a missing separator

The empty strings come first here.

### Mistake 2: Empty separator

`ValueError`.

### Mistake 3: Expecting a list.

---

## 9. Edge cases

### 1. The separator itself is included in the result.

### 2. Only the last separator is used.

### 3. Pair with `partition` for first-versus-last.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| partition() | First occurrence |
| rsplit() | Many parts from the right |
| rfind() | Last position |
| Tuple Unpacking | Natural fit |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split at the last separator.
- [ ] I know the missing-separator result.
