---
title: "String Concatenation"
type: python-concept
level: 2
topic: 8
tags: [string-concatenation]
---

## 1. What is it?

**String concatenation joins strings together to make a longer one, usually with `+`.**

```python
first = "Py"
second = "thon"
print(first + second)
```

Output:

```text
Python
```

---

## 2. Why does it exist?

Messages, file names and labels are built from smaller parts.

---

## 3. When should I use it?

Use `+` for a few pieces, `join()` for many pieces or lists, and f-strings for mixing text with values.

---

## 4. How does it work?

### With `+`

```python
name = "Asha"
print("Hello, " + name + "!")
```

Only strings can be joined to strings:

```python
age = 20
# "Age: " + age            # TypeError
print("Age: " + str(age))
```

### `+=`

```python
s = "a"
s += "b"
s += "c"
print(s)         # abc
```

Each `+=` creates a new string (strings are immutable).

### `join()` for many pieces

```python
parts = ["red", "green", "blue"]
print(", ".join(parts))
```

Output:

```text
red, green, blue
```

### f-strings

```python
print(f"{name} is {age} years old")
```

### Adjacent literals

```python
print("a" "b" "c")      # abc
```

---

## 5. Syntax and rules

```text
a + b
a += b
sep.join(list_of_strings)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Full name

```python
print("Asha" + " " + "Rao")
```

### Example 2: Build with a loop (join is better)

```python
words = ["to", "be", "or"]
sentence = " ".join(words)
print(sentence)
```

### Example 3: Number in text

```python
total = 250
print("Total: " + str(total))
```

### Example 4: Practice

Join the numbers 1 to 5 into the string `"1-2-3-4-5"`.

---

## 8. Common mistakes

### Mistake 1: Mixing str and int

`TypeError`.

### Mistake 2: Slow `+=` in big loops

Use `join`.

### Mistake 3: Forgetting spaces

`"Hello" + "World"` gives `HelloWorld`.

---

## 9. Edge cases

### 1. CPython optimises some `+=` cases but do not rely on it.

### 2. `+` on a list of strings fails

Use `join`.

### 3. Very large strings use lots of memory.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| join() | Join many strings |
| String Repetition | `*` |
| F-Strings | Formatting |
| Type Conversion | `str()` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build strings with `+`, `join` and f-strings.
- [ ] I avoid slow concatenation loops.
