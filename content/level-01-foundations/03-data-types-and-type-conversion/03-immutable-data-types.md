---
title: "Immutable Data Types"
type: python-concept
level: 1
topic: 3
tags: [immutable-data-types]
---

## 1. What is it?

**An immutable data type is a type whose value cannot be changed after it is created. Any "change" actually creates a new object.**

The main immutable types are `int`, `float`, `complex`, `bool`, `str`, `tuple`, `frozenset`, `bytes` and `NoneType`.

```python
name = "python"
name[0] = "P"      # TypeError: 'str' object does not support item assignment
```

---

## 2. Why does it exist?

Immutable objects are **safe**. Many parts of a program can share one object without worrying that someone will change it. They can also be used as dictionary keys and set members, because their value never changes.

---

## 3. When should I use it?

Use immutable types for:

- Fixed data (days of the week, coordinates).
- Dictionary keys.
- Values you want to protect from accidental change.

---

## 4. How does it work?

### Making a "change" creates a new object

```python
text = "cat"
print(id(text))
text = text + "s"
print(text, id(text))       # new id
```

The old string `"cat"` was not modified; `text` now points to a new string.

### Strings

```python
word = "hello"
new_word = word.upper()
print(word, new_word)
```

Output:

```text
hello HELLO
```

String methods return new strings.

### Tuples

```python
point = (3, 4)
# point[0] = 5     # TypeError
point = (5, 4)       # fine: new tuple
```

### Hashable

Immutable objects can be hashed, so they can be dict keys:

```python
locations = {(28.6, 77.2): "Delhi"}
print(locations[(28.6, 77.2)])
```

---

## 5. Syntax and rules

Rules:

1. Item assignment on `str` and `tuple` is not allowed.
2. Methods on `str` return new strings.
3. To "change" a tuple, build a new one: `t = t + (4,)`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Strings do not change in place

```python
s = "abc"
t = s.replace("a", "X")
print(s, t)
```

Output:

```text
abc Xbc
```

### Example 2: Tuple with a list inside

```python
data = ("a", [1, 2])
data[1].append(3)
print(data)
```

Output:

```text
('a', [1, 2, 3])
```

The tuple is unchanged (it still points to the same list), but the list inside changed.

### Example 3: Practice

Try three operations on a string and a tuple and note which ones raise errors.

---

## 8. Common mistakes

### Mistake 1: Expecting `s.upper()` to change `s`

It returns a new string. Assign it: `s = s.upper()`.

### Mistake 2: Building long strings with `+` in a loop

It creates many new strings. Use `"".join(list)`.

### Mistake 3: Thinking immutable means the name cannot change

Only the object is fixed. The name can point to something else.

---

## 9. Edge cases

### 1. Mutable contents inside immutable containers

Tuples can hold lists that change.

### 2. Small integers and short strings may be reused

CPython may give the same object for equal small values.

### 3. `frozenset` is the immutable set

It can be a dictionary key.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Mutable Data Types | Can be changed in place |
| Hashable | Has a stable hash value |
| tuple / str / frozenset | Common immutable types |
| id() | Shows object identity |
| join() | Efficient way to build strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list immutable types.
- [ ] I know why immutable objects are safe to share.
- [ ] I can build strings efficiently.
