---
title: "filter()"
type: python-function
level: 3
topic: 15
tags: [filter]
---

## 1. What is it?

**`filter(function, iterable)` keeps the items for which the function returns a true value, returning a lazy iterator.**

```python
nums = [1, 2, 3, 4, 5, 6]
print(list(filter(lambda n: n % 2 == 0, nums)))
```

Output:

```text
[2, 4, 6]
```

---

## 2. Why does it exist?

It expresses "keep only matching items" without a loop.

---

## 3. When should I use it?

Use it with a named predicate (`filter(str.isdigit, items)`). A comprehension with `if` is often clearer.

---

## 4. How does it work?

```python
print(list(filter(str.isdigit, ["1", "a", "22"])))      # ['1', '22']
print(list(filter(None, [0, 1, "", "x", None])))        # [1, 'x']   (truthy items)
```

### Lazy

```python
f = filter(lambda x: x > 1, [1, 2, 3])
print(next(f), list(f))        # 2 [3]
```

### Compare with a comprehension

```python
[n for n in nums if n % 2 == 0]
list(filter(lambda n: n % 2 == 0, nums))
```

### Inverse

`itertools.filterfalse(pred, items)` keeps items where the predicate is false.

### Chaining

```python
words = ["apple", "fig", "banana"]
print(list(map(str.upper, filter(lambda w: len(w) > 3, words))))
```

---

## 5. Syntax and rules

```text
filter(function_or_None, iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Even numbers

```python
print(list(filter(lambda n: n % 2 == 0, range(10))))
```

### Example 2: Non-empty strings

```python
print(list(filter(None, ["a", "", "b"])))
```

### Example 3: Valid ages

```python
ages = [15, 22, 40, 17]
print(list(filter(lambda a: a >= 18, ages)))
```

### Example 4: Practice

Filter a list of words to those that are palindromes.

---

## 8. Common mistakes

### Mistake 1: Forgetting `list()`.

### Mistake 2: Reusing a consumed filter.

### Mistake 3: Complex lambdas

Use comprehensions.

---

## 9. Edge cases

### 1. `filter(None, ...)` removes falsy items.

### 2. The function must return a truthy/falsy value.

### 3. Lazy evaluation.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| map() | Transform |
| reduce() | Combine |
| itertools.filterfalse | Opposite |
| Conditional Comprehensions | Alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `filter` with functions and `None`.
- [ ] I know the comprehension alternative.
