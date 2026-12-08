---
title: "Encoding and Decoding"
type: python-concept
level: 2
topic: 8
tags: [encoding-and-decoding]
---

## 1. What is it?

**Encoding turns a string (`str`) into bytes; decoding turns bytes back into a string.**

```python
text = "café"
data = text.encode("utf-8")
print(data)
print(data.decode("utf-8"))
```

Output:

```text
b'caf\xc3\xa9'
café
```

---

## 2. Why does it exist?

Files, networks and databases store bytes, not characters. An encoding is the agreed rule for converting between them.

---

## 3. When should I use it?

Use it when reading or writing files, sending data over the network, working with APIs and handling `UnicodeError`s.

---

## 4. How does it work?

| Encoding | Notes |
|---|---|
| `utf-8` | Standard for the web; all characters; 1 to 4 bytes each |
| `ascii` | 128 English characters only |
| `latin-1` | Western European, 1 byte per character |
| `utf-16` | 2 or 4 bytes per character |

```python
s = "Hi €"
print(len(s))                       # 4 characters
print(len(s.encode("utf-8")))       # 6 bytes
print(s.encode("ascii", errors="replace"))   # b'Hi ?'
```

### `errors` options

`strict` (default, raises), `ignore`, `replace`, `backslashreplace`, `xmlcharrefreplace`.

### Files

```python
with open("note.txt", "w", encoding="utf-8") as f:
    f.write("Namaste: नमस्ते")
```

### Always decode with the right encoding

```python
raw = b"caf\xe9"
print(raw.decode("latin-1"))        # café
# raw.decode("utf-8")               # UnicodeDecodeError
```

---

## 5. Syntax and rules

```text
s.encode(encoding="utf-8", errors="strict")
b.decode(encoding="utf-8", errors="strict")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
s = "नमस्ते"
print(s.encode("utf-8").decode("utf-8") == s)
```

### Example 2: Safe decode

```python
data = b"abc\xff"
print(data.decode("utf-8", errors="replace"))
```

### Example 3: Byte count

```python
print(len("日本語".encode("utf-8")))
```

Output:

```text
9
```

### Example 4: Practice

Encode your name in UTF-8 and print each byte as a number.

---

## 8. Common mistakes

### Mistake 1: Mixing `str` and `bytes`

`TypeError`.

### Mistake 2: Not specifying an encoding for files

Defaults vary by system.

### Mistake 3: Decoding with the wrong encoding

Garbled text or errors.

---

## 9. Edge cases

### 1. `len(str)` counts characters, `len(bytes)` counts bytes.

### 2. Encoding can lose data with `ignore`/`replace`.

### 3. BOM

Use `utf-8-sig` to handle it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Bytes versus Strings | The two types |
| Unicode | The character set |
| encode() | Method note |
| open(encoding=...) | File I/O |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can encode and decode with UTF-8.
- [ ] I always set `encoding` for text files.
