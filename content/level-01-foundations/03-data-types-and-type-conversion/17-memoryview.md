---
title: "memoryview"
type: python-concept
level: 1
topic: 3
tags: [memoryview]
---

## 1. What is it?

**`memoryview` lets you look at the memory of another object (like `bytes` or `bytearray`) without making a copy.**

```python
data = bytearray(b"abcdef")
view = memoryview(data)
print(view[0])
print(bytes(view[1:4]))
```

Output:

```text
97
b'bcd'
```

---

## 2. Why does it exist?

Copying large amounts of data is slow and uses extra memory. A `memoryview` gives you a window into the original data, so slicing is instant and uses almost no extra memory.

---

## 3. When should I use it?

Use `memoryview` when you:

- Work with very large binary data.
- Slice buffers many times.
- Pass parts of data to functions without copying.
- Interface with C libraries or array-like objects.

---

## 4. How does it work?

### Slicing without copying

```python
data = bytearray(b"0123456789")
view = memoryview(data)

part = view[2:6]      # no copy made
print(bytes(part))
```

### Changing the original through the view

```python
data = bytearray(b"hello")
view = memoryview(data)
view[0] = ord("J")
print(data)
```

Output:

```text
bytearray(b'Jello')
```

### Read-only data

A view of `bytes` is read-only:

```python
v = memoryview(b"abc")
print(v.readonly)
# v[0] = 1    # TypeError
```

### Useful attributes

| Attribute | Meaning |
|---|---|
| `.nbytes` | Number of bytes |
| `.format` | Type code of each item |
| `.itemsize` | Size of each item |
| `.readonly` | Can it be changed? |

### Release

```python
view.release()
```

This frees the link so the original object can be resized again.

---

## 5. Syntax and rules

```text
memoryview(obj)
```

`obj` must support the buffer protocol (`bytes`, `bytearray`, `array.array`, NumPy arrays).

---

## 6. Parameters and return values

`memoryview(obj)` returns a view object. Methods include `tobytes()`, `tolist()`, `cast(format)` and `release()`.

---

## 7. My practical examples

### Example 1: Compare copy and view

```python
big = bytearray(10_000_000)

slice_copy = big[1000:2000]            # makes a new bytearray
slice_view = memoryview(big)[1000:2000]    # no copy
print(len(slice_copy), len(slice_view))
```

### Example 2: Cast to other item types

```python
import array

nums = array.array("i", [1, 2, 3])
view = memoryview(nums)
print(view.tolist())
```

Output:

```text
[1, 2, 3]
```

### Example 3: Process a chunk

```python
def checksum(chunk):
    return sum(chunk) % 256

data = bytearray(range(100))
print(checksum(memoryview(data)[10:20]))
```

### Example 4: Practice

Create a `bytearray`, make two non-overlapping views and modify each through its view.

---

## 8. Common mistakes

### Mistake 1: Resizing the original while a view exists

Raises `BufferError`. Release the view first.

### Mistake 2: Assuming it holds a copy

Changes to the original are visible in the view.

### Mistake 3: Trying to write to a view of `bytes`

It is read-only.

---

## 9. Edge cases

### 1. Use `with` for auto release

`with memoryview(data) as m:`.

### 2. Not hashable (mostly)

Only read-only byte views can be hashed.

### 3. Multi-dimensional views

`cast` can reshape to look like a table.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| bytes / bytearray | Common targets |
| Buffer protocol | How objects share memory |
| array.array | Compact typed arrays |
| Slicing | Normally copies in lists and bytes |
| Zero-copy | Working without duplicating data |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and slice a memoryview.
- [ ] I understand why it avoids copying.
- [ ] I can release a view.
