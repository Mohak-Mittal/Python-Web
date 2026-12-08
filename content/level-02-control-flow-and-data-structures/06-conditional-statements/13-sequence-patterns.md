---
title: "Sequence Patterns"
type: python-concept
level: 2
topic: 6
tags: [sequence-patterns]
---

## 1. What is it?

**A sequence pattern matches lists and tuples (not strings) by their length and items.**

```python
match [1, 2]:
    case [a, b]:
        print("two items:", a, b)
```

Output:

```text
two items: 1 2
```

---

## 2. Why does it exist?

It lets you check the shape and unpack data in one step, perfect for commands, coordinates and records.

---

## 3. When should I use it?

Use it for command lines (`["move", x, y]`), points, pairs and recursive list processing.

---

## 4. How does it work?

### Fixed length

```python
match (3, 4):
    case (x, y):
        print(x + y)
```

### With literals

```python
match ["go", "north"]:
    case ["go", direction]:
        print("Going", direction)
```

### Variable length with `*`

```python
match [1, 2, 3, 4, 5]:
    case [first, *middle, last]:
        print(first, middle, last)
```

Output:

```text
1 [2, 3, 4] 5
```

### Empty and length checks

```python
def kind(seq):
    match seq:
        case []:
            return "empty"
        case [_]:
            return "one item"
        case [_, _]:
            return "two items"
        case _:
            return "many"

print(kind([]), kind([9]), kind((1, 2, 3)))
```

Output:

```text
empty one item many
```

### Strings are not sequences here

`match "ab": case [a, b]:` does **not** match. `str`, `bytes` and `bytearray` are excluded.

---

## 5. Syntax and rules

```text
case [a, b]:
case (a, b):
case [first, *rest]:
case [*_, last]:
```

Brackets or parentheses both work.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Command parser

```python
def run(cmd):
    match cmd.split():
        case ["quit"]:
            return "bye"
        case ["say", word]:
            return word
        case ["add", a, b]:
            return int(a) + int(b)
        case _:
            return "?"

print(run("add 2 3"))
```

Output:

```text
5
```

### Example 2: Sum recursively

```python
def total(nums):
    match nums:
        case []:
            return 0
        case [head, *tail]:
            return head + total(tail)

print(total([1, 2, 3]))
```

### Example 3: Nested

```python
match (1, (2, 3)):
    case (a, (b, c)):
        print(a + b + c)
```

### Example 4: Practice

Match a list of 3 numbers and print "increasing" when they go up.

---

## 8. Common mistakes

### Mistake 1: Matching a string with a list pattern

Strings are excluded.

### Mistake 2: Using two `*` names

Only one star pattern per sequence.

### Mistake 3: Forgetting length is checked

`[a, b]` does not match three items.

---

## 9. Edge cases

### 1. Any sequence type works

List, tuple, `range`, `deque`.

### 2. Sets and dicts are not sequences.

### 3. `*rest` always gives a list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Capture Patterns | Names bind items |
| Wildcard Patterns | `_` ignores items |
| Iterable Unpacking | Similar idea in assignments |
| Mapping Patterns | For dictionaries |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can match fixed and variable-length sequences.
- [ ] I can write a simple command parser.
