---
title: "center()"
type: python-method
level: 2
topic: 8
tags: [center]
---

## 1. What is it?

**`center()` pads a string on both sides to reach a given width, placing the text in the middle.**

```python
print("hi".center(10, "-"))
```

Output:

```text
----hi----
```

---

## 2. Why does it exist?

Centred titles and banners make console output look neat.

---

## 3. When should I use it?

Use it for headings and boxes. Use `ljust`/`rjust` for left or right alignment, or f-strings with `^`.

---

## 4. How does it work?

```python
print("title".center(11))           # '   title   '
print("title".center(11, "="))      # ===title===
print("long text".center(3))        # long text  (no cutting)
```

If the extra space is odd, one side gets one more character (the left side in some cases):

```python
print(repr("ab".center(5, "*")))    # '**ab*'
```

Same as the f-string: `f"{'title':=^11}"`.

---

## 5. Syntax and rules

```text
str.center(width[, fillchar])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `width` | Total width wanted |
| `fillchar` | One character (default space) |

Returns a new string. If `width <= len(s)` the string is returned unchanged.

---

## 7. My practical examples

### Example 1: Banner

```python
print(" MENU ".center(20, "*"))
```

### Example 2: Box

```python
t = "Hello"
print("+" + "-" * 11 + "+")
print("|" + t.center(11) + "|")
print("+" + "-" * 11 + "+")
```

### Example 3: Table header

```python
for h in ("Name", "Age"):
    print(h.center(8, "."))
```

### Example 4: Practice

Print a centred title between two lines of 30 equal signs.

---

## 8. Common mistakes

### Mistake 1: Using a multi-character fill

`TypeError`.

### Mistake 2: Expecting truncation

Long text is returned as is.

### Mistake 3: Assuming perfect centre for odd gaps.

---

## 9. Edge cases

### 1. Width smaller than length returns the original.

### 2. Fill must be exactly one character.

### 3. Wide Unicode characters may look misaligned.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ljust() / rjust() | Left and right alignment |
| zfill() | Zero padding |
| F-string `^` | Same effect |
| String Alignment | Formatting topic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can centre text with a fill character.
- [ ] I know the alternatives.
