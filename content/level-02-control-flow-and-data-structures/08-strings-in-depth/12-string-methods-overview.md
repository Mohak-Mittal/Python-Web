---
title: "String Methods Overview"
type: python-concept
level: 2
topic: 8
tags: [string-methods-overview]
---

## 1. What is it?

**String methods are built-in functions that belong to strings. You call them with a dot: `text.upper()`.**

```python
s = "  Hello  "
print(s.strip().lower())
```

Output:

```text
hello
```

---

## 2. Why does it exist?

Most text tasks (case change, searching, splitting, cleaning) are already solved by methods, so you do not have to write loops.

---

## 3. When should I use it?

Look here first before writing manual string code. The detailed methods have their own notes in the `String Methods` folder.

---

## 4. How does it work?

### Remember

1. Strings are immutable, so methods **return new strings**.
2. Methods can be chained: `s.strip().title()`.
3. Use `dir(str)` and `help(str.method)` to explore.

### Groups

| Group | Methods |
|---|---|
| Case | `upper`, `lower`, `title`, `capitalize`, `swapcase`, `casefold` |
| Search | `find`, `rfind`, `index`, `rindex`, `count`, `startswith`, `endswith` |
| Replace | `replace`, `translate`, `maketrans`, `removeprefix`, `removesuffix` |
| Split / join | `split`, `rsplit`, `splitlines`, `partition`, `rpartition`, `join` |
| Clean | `strip`, `lstrip`, `rstrip` |
| Align | `center`, `ljust`, `rjust`, `zfill`, `expandtabs` |
| Test | `isalpha`, `isdigit`, `isdecimal`, `isnumeric`, `isalnum`, `isspace`, `islower`, `isupper`, `istitle`, `isidentifier`, `isascii`, `isprintable` |
| Format | `format`, `format_map` |
| Bytes | `encode` |

### See them

```python
methods = [m for m in dir(str) if not m.startswith("_")]
print(len(methods))
```

---

## 5. Syntax and rules

```text
string.method(arguments)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Clean input

```python
raw = "  asha RAO  "
print(raw.strip().title())
```

Output:

```text
Asha Rao
```

### Example 2: Chaining

```python
print("a,b,c".split(",")[-1].upper())
```

### Example 3: Look up help

```python
help(str.split)
```

### Example 4: Practice

Write a function that cleans a name: removes extra spaces and fixes capitalisation.

---

## 8. Common mistakes

### Mistake 1: Ignoring the return value

`s.upper()` does not change `s`.

### Mistake 2: Forgetting brackets

`s.upper` is the method object.

### Mistake 3: Using the wrong method

`find` returns `-1`; `index` raises an error.

---

## 9. Edge cases

### 1. Methods work on `str` only

`bytes` has similar but separate ones.

### 2. Unicode rules matter

`isdigit`, `isnumeric`, `isdecimal` differ.

### 3. `str.method(s)` works too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Methods folder | One note per method |
| dir() / help() | Explore methods |
| Strings Immutable | Why methods return new strings |
| re | For complex patterns |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find the right method for a task.
- [ ] I can chain methods.
