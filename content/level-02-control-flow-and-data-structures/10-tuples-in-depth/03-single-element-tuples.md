---
title: "Single-Element Tuples"
type: python-concept
level: 2
topic: 10
tags: [single-element-tuples]
---

## 1. What is it?

**A single-element tuple needs a trailing comma: `(5,)`. Without the comma it is just a number in brackets.**

```python
a = (5)
b = (5,)
print(type(a), type(b))
```

Output:

```text
<class 'int'> <class 'tuple'>
```

---

## 2. Why does it exist?

Round brackets are also used for grouping in maths, so Python needs the comma to know you mean a tuple.

---

## 3. When should I use it?

Use it when a function needs a one-item tuple, or when building tuples from one value.

---

## 4. How does it work?

```python
t = (5,)
u = 5,                 # also a tuple
print(len(t), t[0])    # 1 5
print(("a",) * 3)      # ('a', 'a', 'a')
```

### Functions that expect tuples

```python
"hello".startswith(("he",))        # needs a tuple of prefixes
```

### Single string vs tuple

```python
print(tuple("abc"))                # ('a', 'b', 'c')
print(("abc",))                    # ('abc',)
```

### In format

```python
point = (3,)
print("x=%d" % point)              # x=3
```

---

## 5. Syntax and rules

```text
(value,)
value,
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compare

```python
print((1) == 1, (1,) == 1)
```

### Example 2: Several prefixes

```python
print("python".startswith(("py",)))
```

### Example 3: Repeat

```python
print((0,) * 4)
```

Output:

```text
(0, 0, 0, 0)
```

### Example 4: Practice

Make a one-item tuple from a string and show that its length is 1.

---

## 8. Common mistakes

### Mistake 1: Writing `(5)`

It is an `int`.

### Mistake 2: Using `tuple("abc")` and expecting `('abc',)`.

### Mistake 3: Forgetting the comma inside a function call.

---

## 9. Edge cases

### 1. A trailing comma also works with several items.

### 2. `x = 1,` creates a tuple without brackets.

### 3. `type((5,))` is `tuple`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Creation | Overview |
| Tuple Packing | Comma rule |
| Empty Tuples | `()` |
| startswith() / endswith() | Accept tuples |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always write one-item tuples correctly.
- [ ] I recognise the comma rule.
