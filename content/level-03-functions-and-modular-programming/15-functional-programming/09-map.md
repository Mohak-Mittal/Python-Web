---
title: "map()"
type: python-function
level: 3
topic: 15
tags: [map]
---

## 1. What is it?

**`map(function, iterable)` applies a function to every item and returns a lazy iterator of the results.**

```python
nums = [1, 2, 3]
print(list(map(lambda x: x * x, nums)))
```

Output:

```text
[1, 4, 9]
```

---

## 2. Why does it exist?

It expresses "transform every item" without writing a loop.

---

## 3. When should I use it?

Use it with an existing function (`map(str, nums)`). With complex expressions a list comprehension is usually clearer.

---

## 4. How does it work?

```python
print(list(map(str, [1, 2, 3])))                 # ['1', '2', '3']
print(list(map(len, ["a", "bb", "ccc"])))        # [1, 2, 3]
print(list(map(str.upper, ["a", "b"])))          # ['A', 'B']
```

### Many iterables

```python
print(list(map(lambda a, b: a + b, [1, 2], [10, 20])))     # [11, 22]
```

Stops at the shortest.

### Lazy

```python
m = map(abs, [-1, -2])
print(m)              # <map object ...>
print(next(m))        # 1
print(list(m))        # [2]  (the rest)
```

A `map` object can be used **once**.

### Comparison

```python
[x * x for x in nums]               # comprehension
list(map(lambda x: x * x, nums))    # map
```

Comprehensions are usually preferred for expressions; `map` is neat for existing functions.

---

## 5. Syntax and rules

```text
map(function, iterable, *iterables)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Convert input

```python
nums = list(map(int, "4 8 15".split()))
print(nums)
```

### Example 2: Two lists

```python
print(list(map(pow, [2, 3], [3, 2])))
```

### Example 3: Clean strings

```python
print(list(map(str.strip, [" a ", "b "])))
```

### Example 4: Practice

Use `map` to convert a list of Celsius temperatures to Fahrenheit.

---

## 8. Common mistakes

### Mistake 1: Forgetting `list()` to see results.

### Mistake 2: Reusing an exhausted `map` object.

### Mistake 3: Using `map` with side effects.

---

## 9. Edge cases

### 1. Python 3 `map` is lazy (Python 2 returned a list).

### 2. Stops at the shortest iterable.

### 3. Exceptions appear when items are consumed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| filter() | Keep items |
| reduce() | Combine items |
| List Comprehensions | Alternative |
| Lazy Evaluation | Why it returns an iterator |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `map` with one or more iterables.
- [ ] I know it is lazy.
