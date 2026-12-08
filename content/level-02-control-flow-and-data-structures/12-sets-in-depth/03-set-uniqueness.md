---
title: "Set Uniqueness"
type: python-concept
level: 2
topic: 12
tags: [set-uniqueness]
---

## 1. What is it?

**Set uniqueness means a set never holds the same item twice. Adding a duplicate does nothing.**

```python
s = {1, 2, 2, 3, 3, 3}
print(s, len(s))
```

Output:

```text
{1, 2, 3} 3
```

---

## 2. Why does it exist?

Removing duplicates and checking "have I seen this?" are among the most common data tasks.

---

## 3. When should I use it?

Use sets to deduplicate, count unique values and compare groups.

---

## 4. How does it work?

Items are compared with `==` and hashes:

```python
print({1, 1.0, True})              # {1}  (all equal)
print({"a", "A"})                  # two items (case matters)
```

### Deduplicate a list

```python
items = [3, 1, 3, 2, 1]
print(list(set(items)))            # order not guaranteed
print(list(dict.fromkeys(items)))  # [3, 1, 2]  keeps order
```

### Count unique

```python
print(len(set("hello world")))
```

### Unique in order using a seen set

```python
seen, result = set(), []
for x in items:
    if x not in seen:
        seen.add(x)
        result.append(x)
```

---

## 5. Syntax and rules

```text
set(items)
len(set(items))
x in my_set
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unique words

```python
words = "the cat and the hat".split()
print(len(set(words)))
```

### Example 2: Duplicate check

```python
nums = [1, 2, 3, 2]
print(len(nums) != len(set(nums)))
```

### Example 3: Common letters

```python
print(set("apple") & set("grape"))
```

### Example 4: Practice

Check if a string has all unique characters.

---

## 8. Common mistakes

### Mistake 1: Expecting sets to keep order when deduplicating.

### Mistake 2: Assuming `1` and `True` are different.

### Mistake 3: Putting unhashable items in a set.

---

## 9. Edge cases

### 1. Equal numbers of different types merge.

### 2. Strings are case-sensitive.

### 3. Tuples are allowed, lists are not.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Set Creation | Ways to build sets |
| fromkeys() | Ordered deduplication |
| Hashable Dictionary Keys | What can be in a set |
| Set Operations | Compare groups |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can deduplicate with sets.
- [ ] I can keep order when needed.
