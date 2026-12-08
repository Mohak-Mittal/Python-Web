---
title: "Padding"
type: python-concept
level: 1
topic: 5
tags: [padding]
---

## 1. What is it?

**Padding means adding extra characters (spaces, zeros or others) around a value to reach a certain width.**

```python
print(f"{7:03d}")        # 007
print(f"{'hi':*<6}")     # hi****
print("5".zfill(3))      # 005
```

---

## 2. Why does it exist?

Padding gives values equal lengths so they line up, and it creates fixed-format IDs, codes and timestamps.

---

## 3. When should I use it?

Use padding for IDs (`INV-00042`), times (`09:05`), binary bytes (`00001010`) and table columns.

---

## 4. How does it work?

### Zero padding

```python
print(f"{5:02d}")          # 05
print(f"{42:05d}")         # 00042
print(f"{3.5:07.2f}")      # 0003.50
print(f"{-5:04d}")         # -005
print(f"{10:08b}")         # 00001010
```

### Space padding

```python
print(f"{'a':5}|")     # a    |  (text pads on the right)
print(f"{1:5}|")       #     1| (numbers pad on the left)
```

### Custom fill character

```python
print(f"{'x':#^9}")        # ####x####
print(f"{'end':.>10}")     # .......end
```

### String methods

```python
print("7".zfill(3))              # 007
print("7".rjust(3, "0"))         # 007
print("name".ljust(8, "."))      # name....
```

### Clock time

```python
h, m, s = 9, 5, 3
print(f"{h:02d}:{m:02d}:{s:02d}")     # 09:05:03
```

### Remove padding

```python
print("  hi  ".strip())      # hi
print("007".lstrip("0"))     # 7
```

---

## 5. Syntax and rules

```text
f"{value:fill align width}"
f"{number:0width}"
str.zfill(width)
```

---

## 6. Parameters and return values

`zfill(width)` pads with zeros on the left and keeps a leading sign.

---

## 7. My practical examples

### Example 1: Invoice numbers

```python
for n in (1, 25, 300):
    print(f"INV-{n:05d}")
```

Output:

```text
INV-00001
INV-00025
INV-00300
```

### Example 2: Time format

```python
seconds = 3725
print(f"{seconds // 3600:02d}:{seconds % 3600 // 60:02d}:{seconds % 60:02d}")
```

Output:

```text
01:02:05
```

### Example 3: Binary bytes

```python
for b in (3, 17, 255):
    print(f"{b:08b}")
```

### Example 4: Practice

Print a list of numbers 1 to 12 as two-digit values in rows of 4.

---

## 8. Common mistakes

### Mistake 1: Using `0` padding on text

Works with `zfill` but `f"{'ab':05}"` pads with spaces.

### Mistake 2: Forgetting the width

`f"{5:0d}"` does nothing.

### Mistake 3: Padding then converting back

`int("007")` is just `7`.

---

## 9. Edge cases

### 1. Negative numbers keep the sign first

`-007` style.

### 2. Padding never cuts

A longer value stays whole.

### 3. Leading zeros in literals

`007` is invalid in Python 3 code.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Alignment | Where the fill goes |
| Width and Precision | Field size |
| zfill() | Zero padding method |
| Format Specifications | Spec syntax |
| strip() | Remove padding |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can zero-pad and space-pad.
- [ ] I can pick any fill character.
- [ ] I can format clock times.
