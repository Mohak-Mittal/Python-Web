---
title: "Wildcard Patterns"
type: python-concept
level: 2
topic: 6
tags: [wildcard-patterns]
---

## 1. What is it?

**The wildcard pattern `_` matches anything and does not store the value.**

```python
match "banana":
    case "apple":
        print("apple")
    case _:
        print("something else")
```

Output:

```text
something else
```

---

## 2. Why does it exist?

You need a default case for "everything else", and a way to ignore parts of a structure you do not care about.

---

## 3. When should I use it?

Use `_` as the last case (default) and inside patterns to skip values.

---

## 4. How does it work?

### Default case

`case _:` always matches, so it must be last.

### Ignore parts

```python
match (1, 2, 3):
    case (first, _, last):
        print(first, last)
```

Output:

```text
1 3
```

### Ignore many

```python
match [1, 2, 3, 4]:
    case [first, *_]:
        print(first)
```

### Difference from a capture

A capture `x` stores the value. `_` does not. You can use `_` several times in one pattern:

```python
match ("a", "b", "c"):
    case (_, _, c):
        print(c)
```

### Not the same as normal `_` variable

In normal code `_` is just a conventional throw-away name. In `match`, it is special.

---

## 5. Syntax and rules

```text
case _:
case (x, _):
case [_, *_]:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Default

```python
code = 999
match code:
    case 200:
        print("OK")
    case _:
        print("Unhandled", code)
```

### Example 2: Only the second item

```python
match ("id", 7, "x"):
    case (_, number, _):
        print(number)
```

### Example 3: Any non-empty list

```python
match [5]:
    case [_, *_]:
        print("non-empty")
    case []:
        print("empty")
```

### Example 4: Practice

Write a match that ignores the middle value of a three-item tuple.

---

## 8. Common mistakes

### Mistake 1: Putting `_` first

It hides later cases.

### Mistake 2: Expecting `_` to hold the value

It does not bind.

### Mistake 3: Omitting it

Unmatched values silently do nothing.

---

## 9. Edge cases

### 1. Allowed once as last case only

Irrefutable patterns must be last.

### 2. `*_` skips any number of items.

### 3. Works in any nested position.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Capture Patterns | Bind values |
| match-case | Main statement |
| Sequence Patterns | Positions to ignore |
| Default case | Role of `_` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always add a `case _` when needed.
- [ ] I can ignore parts of a pattern.
