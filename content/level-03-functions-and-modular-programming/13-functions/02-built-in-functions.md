---
title: "Built-in Functions"
type: python-concept
level: 3
topic: 13
tags: [built-in-functions]
---

## 1. What is it?

**Built-in functions are functions that Python provides in every program. You can use them without importing anything.**

```python
print(len("python"))
print(max(3, 9, 4))
print(sorted([3, 1, 2]))
```

Output:

```text
6
9
[1, 2, 3]
```

---

## 2. Why does it exist?

Common tasks (length, sum, sorting, conversion) are already solved, so you do not have to write them again.

---

## 3. When should I use it?

Always check for a built-in before writing your own. They are fast, tested and well known to every Python programmer.

---

## 4. How does it work?

Built-ins live in the `builtins` module and are found last in the LEGB name lookup.

```python
import builtins
print(len(dir(builtins)) > 100)       # True
print(builtins.len is len)            # True
```

### Groups

| Group | Examples |
|---|---|
| Input/Output | `print`, `input`, `open` |
| Types and conversion | `int`, `float`, `str`, `bool`, `list`, `dict`, `set`, `tuple` |
| Numbers | `abs`, `round`, `min`, `max`, `sum`, `pow`, `divmod` |
| Sequences | `len`, `sorted`, `reversed`, `enumerate`, `zip`, `range` |
| Functional | `map`, `filter`, `any`, `all` |
| Objects | `type`, `isinstance`, `id`, `dir`, `help`, `getattr`, `setattr` |
| Other | `repr`, `ord`, `chr`, `iter`, `next`, `callable` |

### Do not shadow them

```python
list = [1, 2]            # hides the built-in list!
# list("abc")            # TypeError now
del list                 # restores access
```

---

## 5. Syntax and rules

```text
function_name(arguments)
dir(builtins)
help(len)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Summary numbers

```python
nums = [4, 8, 15]
print(len(nums), sum(nums), min(nums), max(nums))
```

### Example 2: any and all

```python
print(any(n > 10 for n in nums), all(n > 3 for n in nums))
```

### Example 3: Read the help

```python
help(round)
```

### Example 4: Practice

List ten built-in functions you have used and what each returns.

---

## 8. Common mistakes

### Mistake 1: Naming a variable like a built-in (`list`, `str`, `max`, `sum`, `id`)

Hides the real function.

### Mistake 2: Re-writing built-ins

Use the existing one.

### Mistake 3: Guessing instead of reading `help()`.

---

## 9. Edge cases

### 1. Built-ins are the last stop in LEGB lookup.

### 2. `builtins` module lets you reach hidden ones.

### 3. Some built-ins are classes (`int`, `list`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Built-in Scope | Where they live |
| LEGB Rule | Name lookup |
| help() / dir() | Explore |
| Variable Shadowing | The risk |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the main built-in functions.
- [ ] I avoid shadowing them.
