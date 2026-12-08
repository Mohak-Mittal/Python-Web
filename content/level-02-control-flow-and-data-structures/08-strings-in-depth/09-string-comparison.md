---
title: "String Comparison"
type: python-concept
level: 2
topic: 8
tags: [string-comparison]
---

## 1. What is it?

**String comparison checks equality or order between strings.**

```python
print("apple" == "apple")      # True
print("apple" < "banana")      # True
print("Zoo" < "apple")         # True (capital letters come first)
```

---

## 2. Why does it exist?

Programs compare text to check passwords, sort names and search records.

---

## 3. When should I use it?

Use `==` and `!=` for equality, `<` `>` for dictionary-like ordering, and `lower()` or `casefold()` for case-insensitive checks.

---

## 4. How does it work?

### Equality is exact

```python
print("a" == "A")                    # False
print("python" == "Python".lower())  # True
```

### Ordering uses Unicode code points

Python compares character by character using `ord()`:

```python
print(ord("A"), ord("a"))     # 65 97
print("B" < "a")              # True
print("abc" < "abd")          # True
print("ab" < "abc")           # True (shorter prefix is smaller)
```

### Sorting

```python
names = ["bob", "Alice", "carol"]
print(sorted(names))                      # ['Alice', 'bob', 'carol']
print(sorted(names, key=str.lower))       # ['Alice', 'bob', 'carol']
```

### Case-insensitive match

```python
print("Straße".casefold() == "STRASSE".casefold())    # True
```

### `is` is not equality

```python
a = "hello world"
b = "hello world"
print(a == b)         # True
# do not use: a is b
```

---

## 5. Syntax and rules

```text
a == b    a != b    a < b    a <= b    a > b    a >= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Password check

```python
print("python123" == "python123")
```

### Example 2: Case-insensitive search

```python
answer = "YES"
print(answer.lower() == "yes")
```

### Example 3: Alphabetical order

```python
a, b = "mango", "apple"
print(min(a, b))
```

### Example 4: Practice

Sort a list of names ignoring case.

---

## 8. Common mistakes

### Mistake 1: Comparing without normalising case

`"Yes" != "yes"`.

### Mistake 2: Using `is` for equality

Use `==`.

### Mistake 3: Assuming dictionary order for accents

Unicode order differs from local order.

---

## 9. Edge cases

### 1. Numbers as text

`"10" < "9"` is `True`.

### 2. Accents

`"é"` can be one or two code points (see normalisation).

### 3. Locale-aware sorting needs `locale` or `icu`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Comparison Operators | General rules |
| casefold() | Strong case folding |
| Unicode Normalization | Equal-looking text |
| sorted() | Sort strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compare and sort strings safely.
- [ ] I know code-point ordering.
