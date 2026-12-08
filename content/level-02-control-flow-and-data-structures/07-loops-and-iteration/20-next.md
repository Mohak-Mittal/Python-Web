---
title: "next()"
type: python-function
level: 2
topic: 7
tags: [next]
---

## 1. What is it?

**`next()` gets the next item from an iterator. If there are no more items it raises `StopIteration`, unless you give a default.**

```python
it = iter([1, 2])
print(next(it))
print(next(it))
print(next(it, "done"))
```

Output:

```text
1
2
done
```

---

## 2. Why does it exist?

It lets you take items one at a time, find the first match, or skip values, without a full loop.

---

## 3. When should I use it?

Use it to get the first item that matches a condition, skip a header, or pull values manually from an iterator.

---

## 4. How does it work?

```python
it = iter(["a", "b"])
print(next(it))        # a
print(next(it))        # b
# next(it)             # StopIteration
print(next(it, None))  # None (default instead of error)
```

### First match

```python
nums = [3, 8, 5, 10]
first_even = next((n for n in nums if n % 2 == 0), None)
print(first_even)
```

Output:

```text
8
```

### Lists are not iterators

```python
nums = [1, 2]
# next(nums)          # TypeError: 'list' object is not an iterator
print(next(iter(nums)))
```

### Manual loop

```python
it = iter([1, 2, 3])
while (x := next(it, None)) is not None:
    print(x)
```

---

## 5. Syntax and rules

```text
next(iterator)
next(iterator, default)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `iterator` | Must be an iterator |
| `default` | Returned when exhausted |

---

## 7. My practical examples

### Example 1: Skip header

```python
lines = iter(["id,name", "1,Asha"])
next(lines)
print(next(lines))
```

### Example 2: Find first match

```python
words = ["cat", "apple", "dog"]
print(next((w for w in words if w.startswith("a")), "none"))
```

### Example 3: Generator

```python
def count():
    yield 1
    yield 2

g = count()
print(next(g), next(g))
```

### Example 4: Practice

Get the first word longer than 5 letters from a sentence, or `"none"`.

---

## 8. Common mistakes

### Mistake 1: Calling `next()` on a list

Use `next(iter(my_list))`.

### Mistake 2: Forgetting the default

`StopIteration` stops your code.

### Mistake 3: Expecting restart

Iterators do not rewind.

---

## 9. Edge cases

### 1. `StopIteration` inside a generator becomes `RuntimeError` (Python 3.7+).

### 2. `next()` with a default never raises `StopIteration`.

### 3. Consumes the item

It cannot be read again.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| iter() | Makes an iterator |
| Generators | Produce items with `yield` |
| StopIteration | The end signal |
| for Loop | Calls `next()` for you |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `next()` with a default.
- [ ] I can find the first match with a generator.
