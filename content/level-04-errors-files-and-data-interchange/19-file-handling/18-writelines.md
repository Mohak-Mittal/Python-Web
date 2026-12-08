---
title: "writelines()"
type: python-method
level: 4
topic: 19
tags: [writelines]
---

## 1. What is it?

**`writelines()` writes a list (or any iterable) of strings to a file. It does not add newline characters.**

```python
lines = ["one\n", "two\n", "three\n"]
with open("out.txt", "w", encoding="utf-8") as f:
    f.writelines(lines)
```

---

## 2. Why does it exist?

It writes many strings in one call.

---

## 3. When should I use it?

Use it when you already have a collection of strings. Add `"\n"` yourself.

---

## 4. How does it work?

```python
names = ["Asha", "Ravi", "Meena"]

with open("names.txt", "w", encoding="utf-8") as f:
    f.writelines(n + "\n" for n in names)      # generator works too

with open("names.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(names) + "\n")           # equivalent
```

### Common mistake

```python
f.writelines(["a", "b", "c"])       # writes "abc" (no separators)
```

### Only strings

```python
# f.writelines([1, 2])   # TypeError
f.writelines(str(n) + "\n" for n in [1, 2])
```

### Name is misleading

It does not "write lines"; it writes the strings as given.

### Performance

Slightly faster than many `write` calls but usually not important.

---

## 5. Syntax and rules

```text
file.writelines(iterable_of_strings)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: With newlines

```python
with open("wl.txt", "w", encoding="utf-8") as f:
    f.writelines(f"{n}\n" for n in range(3))
print(open("wl.txt").read())
```

### Example 2: No separators

```python
with open("wl.txt", "w", encoding="utf-8") as f:
    f.writelines(["a", "b"])
print(open("wl.txt").read())
```

### Example 3: Append lines

```python
with open("wl.txt", "a", encoding="utf-8") as f:
    f.writelines(["x\n", "y\n"])
```

### Example 4: Practice

Save a list of numbers to a file, one per line, using `writelines`.

---

## 8. Common mistakes

### Mistake 1: Expecting newlines to be added.

### Mistake 2: Passing non-strings.

### Mistake 3: Passing a single string (writes characters one by one).

---

## 9. Edge cases

### 1. Accepts any iterable.

### 2. Returns `None`.

### 3. Passing a string writes it as is (iterating characters).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| write() | One string |
| print(file=) | Adds newline |
| join() (Level 02) | Alternative |
| Append Mode | Adding lines |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `writelines` correctly.
- [ ] I add newlines myself.
