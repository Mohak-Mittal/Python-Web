---
title: "partition()"
type: python-method
level: 2
topic: 8
tags: [partition]
---

## 1. What is it?

**`partition()` splits a string at the first occurrence of a separator and returns a 3-item tuple: (before, separator, after).**

```python
print("key=value=x".partition("="))
```

Output:

```text
('key', '=', 'value=x')
```

---

## 2. Why does it exist?

Splitting into exactly one left part and one right part is common (key and value, user and domain), and `partition` never fails when the separator is missing.

---

## 3. When should I use it?

Use it when you need a single split at the first separator. Use `rpartition` for the last one.

---

## 4. How does it work?

```python
print("a-b-c".partition("-"))        # ('a', '-', 'b-c')
print("abc".partition("-"))          # ('abc', '', '')
```

If the separator is not found you get `(whole_string, "", "")`.

### Unpack

```python
user, at, domain = "asha@site.com".partition("@")
if at:
    print(user, domain)
else:
    print("no @ sign")
```

---

## 5. Syntax and rules

```text
str.partition(sep)
```

---

## 6. Parameters and return values

`sep` must be a non-empty string. Returns a tuple `(head, sep, tail)`.

---

## 7. My practical examples

### Example 1: Key and value

```python
key, _, value = "name=Asha".partition("=")
print(key, value)
```

### Example 2: File name and extension (first dot)

```python
name, _, ext = "archive.tar.gz".partition(".")
print(name, ext)
```

Output:

```text
archive tar.gz
```

### Example 3: Not found

```python
print("hello".partition(","))
```

### Example 4: Practice

Split `"Last, First"` into two parts and swap them.

---

## 8. Common mistakes

### Mistake 1: Expecting a list

It returns a tuple.

### Mistake 2: Empty separator

`ValueError`.

### Mistake 3: Assuming the separator exists

Check the middle item.

---

## 9. Edge cases

### 1. Only the first separator is used.

### 2. The separator itself is returned.

### 3. `rpartition` splits at the last one.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| rpartition() | From the right |
| split() | Many parts |
| find() | Position of a separator |
| Tuple Unpacking | Natural fit |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split once with `partition`.
- [ ] I check the separator item.
