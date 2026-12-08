---
title: "sort()"
type: python-method
level: 2
topic: 9
tags: [sort]
---

## 1. What is it?

**`sort()` sorts the list in place (changing it) and returns `None`. Use `sorted()` to get a new sorted list.**

```python
x = [3, 1, 2]
x.sort()
print(x)
```

Output:

```text
[1, 2, 3]
```

---

## 2. Why does it exist?

Ordered data is easier to search, display and process.

---

## 3. When should I use it?

Use `sort()` when you want to change the list. Use `sorted()` when you need a new list or must keep the original.

---

## 4. How does it work?

```python
words = ["banana", "Apple", "cherry"]
words.sort()                            # ['Apple', 'banana', 'cherry']
words.sort(key=str.lower)               # ['Apple', 'banana', 'cherry']
words.sort(key=len)                     # by length
words.sort(reverse=True)                # descending
```

### Key function

```python
people = [("Asha", 21), ("Ravi", 19)]
people.sort(key=lambda p: p[1])
print(people)                           # [('Ravi', 19), ('Asha', 21)]
```

### Stable sort

Equal items keep their original order, so you can sort by several keys in steps.

### Mixed types

```python
# [1, "a"].sort()      # TypeError
```

### `sort()` returns `None`

```python
y = [2, 1].sort()
print(y)               # None
```

---

## 5. Syntax and rules

```text
list.sort(*, key=None, reverse=False)
sorted(iterable, *, key=None, reverse=False)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `key` | Function that gives the sort value for each item |
| `reverse` | `True` for descending order |

Both are keyword-only. Returns `None`.

---

## 7. My practical examples

### Example 1: Numbers

```python
nums = [5, 2, 9, 1]
nums.sort(reverse=True)
print(nums)
```

### Example 2: Records

```python
students = [{"n": "A", "m": 80}, {"n": "B", "m": 90}]
students.sort(key=lambda s: s["m"], reverse=True)
print(students[0]["n"])
```

### Example 3: Keep original

```python
orig = [3, 1, 2]
print(sorted(orig), orig)
```

### Example 4: Practice

Sort words by length, then alphabetically for equal lengths.

---

## 8. Common mistakes

### Mistake 1: `x = x.sort()`

Sets `x` to `None`.

### Mistake 2: Sorting mixed types.

### Mistake 3: Using `cmp` functions

Use `key` (or `functools.cmp_to_key`).

---

## 9. Edge cases

### 1. Stable sort.

### 2. Strings sort by code point.

### 3. `sort` is O(n log n) and uses Timsort.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| sorted() | Returns a new list |
| reverse() | Reverse order |
| key= functions | Custom ordering |
| operator.itemgetter | Fast keys |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can sort with `key` and `reverse`.
- [ ] I never assign the result of `sort()`.
