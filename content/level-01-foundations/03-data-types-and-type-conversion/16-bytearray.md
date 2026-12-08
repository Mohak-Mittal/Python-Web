---
title: "bytearray"
type: python-concept
level: 1
topic: 3
tags: [bytearray]
---

## 1. What is it?

**`bytearray` is a mutable (changeable) sequence of bytes.**

It is like `bytes`, but you can modify items after creation.

```python
b = bytearray(b"hello")
b[0] = 72          # 72 is the number for "H"
print(b)
```

Output:

```text
bytearray(b'Hello')
```

---

## 2. Why does it exist?

When you need to build or edit binary data piece by piece (such as filling a buffer from a network), creating a new immutable `bytes` every time is wasteful. `bytearray` changes in place.

---

## 3. When should I use it?

Use `bytearray` to:

- Build binary messages step by step.
- Modify binary data.
- Read data directly into a reusable buffer.

---

## 4. How does it work?

### Create

```python
a = bytearray(b"abc")
b = bytearray([65, 66, 67])
c = bytearray(5)            # five zero bytes
d = bytearray("hi", "utf-8")
```

### Change

```python
data = bytearray(b"abc")
data.append(100)             # add a byte
data.extend(b"ef")           # add several
data[0] = 65                 # change an item
data[1:3] = b"XY"            # change a slice
print(data)
```

### Convert

```python
final = bytes(data)          # immutable copy
text = data.decode("utf-8", errors="replace")
```

### Common methods

`append`, `extend`, `insert`, `pop`, `remove`, `reverse`, `clear`, `decode`, plus the usual search methods.

---

## 5. Syntax and rules

```text
bytearray(source=b"")
bytearray(int_count)
bytearray(text, encoding)
```

Rules:

1. Items are integers 0–255.
2. It is not hashable (mutable).
3. It supports most list-like operations.

---

## 6. Parameters and return values

`bytearray.append(x)` adds one byte (an int from 0 to 255). `bytearray.extend(iterable)` adds many.

---

## 7. My practical examples

### Example 1: Build a packet

```python
packet = bytearray()
packet.append(1)               # type
packet.extend(b"HELLO")        # payload
print(packet)
```

### Example 2: Flip every byte

```python
data = bytearray(b"\x00\x01\x02")
for i in range(len(data)):
    data[i] = 255 - data[i]
print(list(data))
```

Output:

```text
[255, 254, 253]
```

### Example 3: Read into a buffer

```python
buffer = bytearray(4)
with open("data.bin", "rb") as f:
    f.readinto(buffer)
```

### Example 4: Practice

Make a `bytearray` of the word "python" and change it to "Python" using item assignment.

---

## 8. Common mistakes

### Mistake 1: Assigning a character

`b[0] = "H"` fails. Use `ord("H")` or `72`.

### Mistake 2: Using it as a dictionary key

It is not hashable.

### Mistake 3: Forgetting to convert for final use

Some APIs expect `bytes`.

---

## 9. Edge cases

### 1. Memory can be shared

`memoryview(bytearray)` lets you edit without copying.

### 2. Resizing is allowed

Unlike an array of fixed size.

### 3. Slice assignment can change the length

Replacing two bytes by three makes the array longer.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| bytes | Immutable version |
| memoryview | View of memory |
| Binary I/O | Reading and writing bytes |
| Buffer | Reusable storage area |
| Mutable Data Types | bytearray is one |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and change a bytearray.
- [ ] I can convert to bytes and text.
- [ ] I know when mutability helps.
