---
title: "rindex()"
type: python-method
level: 2
topic: 8
tags: [rindex]
---

## 1. What is it?

**`rindex()` returns the highest index of a substring, like `rfind()`, but raises `ValueError` if it is not found.**

```python
print("banana".rindex("an"))
```

Output:

```text
3
```

---

## 2. Why does it exist?

It makes a missing substring an explicit error when the text must exist.

---

## 3. When should I use it?

Use it when the substring is required. Otherwise use `rfind`.

---

## 4. How does it work?

```python
s = "a/b/c"
print(s.rindex("/"))          # 3
try:
    s.rindex("x")
except ValueError as e:
    print("error:", e)        # substring not found
```

---

## 5. Syntax and rules

```text
str.rindex(sub[, start[, end]])
```

---

## 6. Parameters and return values

Same parameters as `rfind`. Returns an `int` or raises `ValueError`.

---

## 7. My practical examples

### Example 1: Last colon

```python
host = "example.com:8080"
print(host[host.rindex(":") + 1:])
```

### Example 2: Guard

```python
try:
    "abc".rindex("z")
except ValueError:
    print("not found")
```

### Example 3: Range

```python
print("abcabc".rindex("b", 0, 4))
```

### Example 4: Practice

Split `"a,b,c"` into everything before the last comma and the last item.

---

## 8. Common mistakes

### Mistake 1: Not catching `ValueError`.

### Mistake 2: Confusing with `index` (first match).

### Mistake 3: Using for yes/no tests.

---

## 9. Edge cases

### 1. Returns the start of the last match.

### 2. Case-sensitive.

### 3. Empty substring returns `len(s)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| rfind() | Returns -1 instead |
| index() | First match |
| rpartition() | Split from the right |
| String Searching | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `rindex` safely.
- [ ] I know the `find`/`index` family.
