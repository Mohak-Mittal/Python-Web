---
title: "reversed()"
type: python-function
level: 2
topic: 7
tags: [reversed]
---

## 1. What is it?

**`reversed()` returns an iterator that goes through a sequence from the end to the start.**

```python
for n in reversed([1, 2, 3]):
    print(n)
```

Output:

```text
3
2
1
```

---

## 2. Why does it exist?

Reading backwards is common (undo history, countdowns, processing from the end) and `reversed` does it without changing the original.

---

## 3. When should I use it?

Use it to loop backwards without modifying data. Use `list.reverse()` if you want to reverse a list in place.

---

## 4. How does it work?

```python
word = "python"
print("".join(reversed(word)))        # nohtyp
print(word[::-1])                      # nohtyp (slicing)
```

### Does not change the original

```python
nums = [1, 2, 3]
print(list(reversed(nums)), nums)
```

Output:

```text
[3, 2, 1] [1, 2, 3]
```

### Works with sequences

Lists, tuples, strings, ranges, and any object that has `__reversed__` or supports `len()` and indexing. Sets and generators cannot be reversed.

```python
for i in reversed(range(3)):
    print(i, end=" ")
```

Output:

```text
2 1 0 
```

### Dictionaries (3.8+)

```python
d = {"a": 1, "b": 2}
print(list(reversed(d)))       # ['b', 'a']
```

---

## 5. Syntax and rules

```text
reversed(sequence)
```

---

## 6. Parameters and return values

Returns a lazy iterator. Use `list()` or `"".join()` to materialise.

---

## 7. My practical examples

### Example 1: Palindrome

```python
s = "level"
print(s == "".join(reversed(s)))
```

### Example 2: Last items first

```python
history = ["open", "edit", "save"]
for action in reversed(history):
    print("undo", action)
```

### Example 3: Countdown

```python
for n in reversed(range(1, 4)):
    print(n)
```

### Example 4: Practice

Print the digits of a number in reverse using `reversed(str(n))`.

---

## 8. Common mistakes

### Mistake 1: Expecting a list back

It is an iterator.

### Mistake 2: Using it on a set

`TypeError`.

### Mistake 3: Confusing with `sorted(..., reverse=True)`

That sorts first.

---

## 9. Edge cases

### 1. One pass only

A reversed iterator is used up after one loop.

### 2. `list.reverse()` returns `None`

And changes the list.

### 3. Custom classes need `__reversed__` or sequence protocol.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List reverse() | In-place reverse |
| Slicing [ | -1] :: Makes a reversed copy |
| sorted() | Sorting with reverse option |
| iter() | How iteration works |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop backwards with `reversed`.
- [ ] I know when to use slicing or `.reverse()`.
