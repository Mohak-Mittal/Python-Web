---
title: "sep Parameter"
type: python-concept
level: 1
topic: 5
tags: [sep-parameter]
---

## 1. What is it?

**`sep` is the parameter of `print()` that sets the text placed between multiple values.**

```python
print("a", "b", "c")             # a b c   (default: one space)
print("a", "b", "c", sep="-")    # a-b-c
```

---

## 2. Why does it exist?

Often you want values joined by a comma, dash, tab or nothing at all, without building the string yourself.

---

## 3. When should I use it?

Use `sep` for CSV-like lines, dates (`2025-01-31`), paths, and compact output.

---

## 4. How does it work?

### Examples

```python
print(2025, 1, 31, sep="-")       # 2025-1-31
print("Name", "Age", sep="\t")    # tab-separated
print("a", "b", "c", sep="")      # abc
print("a", "b", "c", sep="\n")    # one item per line
print("x", "y", sep=" | ")        # x | y
```

### With unpacking

```python
items = ["red", "green", "blue"]
print(*items, sep=", ")
```

Output:

```text
red, green, blue
```

The `*` spreads the list into separate arguments.

### Default

If you pass `sep=None`, the default space is used.

### Rules

- `sep` must be a string (or `None`).
- It applies only **between** values, not after the last one.

---

## 5. Syntax and rules

```text
print(a, b, c, sep="text")
```

---

## 6. Parameters and return values

| Value | Effect |
|---|---|
| `" "` | Default |
| `""` | No separator |
| `"\n"` | New line between items |
| `"\t"` | Tab |

---

## 7. My practical examples

### Example 1: Date

```python
day, month, year = 5, 8, 2025
print(day, month, year, sep="/")
```

Output:

```text
5/8/2025
```

### Example 2: List to line

```python
nums = [1, 2, 3]
print(*nums, sep=" + ", end=" = ")
print(sum(nums))
```

Output:

```text
1 + 2 + 3 = 6
```

### Example 3: One per line

```python
print(*["a", "b", "c"], sep="\n")
```

### Example 4: Practice

Print numbers 1 to 5 as `1,2,3,4,5` using `sep`.

---

## 8. Common mistakes

### Mistake 1: Passing a number

`sep=1` raises `TypeError`.

### Mistake 2: Expecting a separator after the last item

It is only between items.

### Mistake 3: Forgetting `*` for lists

`print(items, sep=",")` prints the list as one item.

---

## 9. Edge cases

### 1. `sep` and `end` are keyword-only

You must write `sep=...`.

### 2. One argument

`sep` has no effect.

### 3. Escape sequences work

`\n` and `\t` are interpreted.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| print() | The function |
| end Parameter | Controls the ending |
| * unpacking | Spreads a list into arguments |
| str.join() | Another way to join text |
| Output Formatting | Overall topic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `sep` with unpacking.
- [ ] I know it applies between items only.
- [ ] I can compare `sep` and `join`.
