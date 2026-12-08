---
title: "Source Code Encoding"
type: python-concept
level: 1
topic: 1
tags: [source-code-encoding]
---

## 1. What is it?

**Source code encoding is the system used to turn the characters in your file into bytes (and back).**

Computers store everything as numbers. An *encoding* is a rule such as "the letter A is 65."

Python 3 source files are read as **UTF-8** by default. UTF-8 can represent almost every character in the world: English, Hindi, Chinese, emoji and more.

---

## 2. Why does it exist?

Without a shared encoding, text would turn into garbage. For example, a file saved in one encoding and opened as another may show strange symbols.

UTF-8 became the standard because it is flexible and works for all languages.

---

## 3. When should I use it?

You need to think about encoding when:

- Your code or data contains non-English letters or symbols.
- You read or write text files.
- You receive text from the web or another program.
- You see errors like `UnicodeDecodeError`.

---

## 4. How does it work?

### Strings and bytes

A Python `str` holds characters. Bytes (`bytes`) hold raw numbers. Encoding converts `str` to `bytes`. Decoding goes back.

```python
text = "नमस्ते"
data = text.encode("utf-8")
print(data)
print(data.decode("utf-8"))
```

### Declaring an encoding

By default you do not need to write anything. If your file uses a different encoding, add a special comment in the first two lines:

```python
# -*- coding: latin-1 -*-
```

### Opening files with an encoding

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Café ☕")
```

---

## 5. Syntax and rules

Rules:

1. Python 3 source is UTF-8 by default.
2. A coding comment must be on line 1 or 2: `# coding: utf-8`.
3. Use `.encode(name)` and `.decode(name)` for conversions.
4. Always pass `encoding="utf-8"` to `open()` for text files to avoid system differences.

---

## 6. Parameters and return values

| Method | Meaning | Returns |
|---|---|---|
| `str.encode(encoding="utf-8", errors="strict")` | Convert text to bytes | `bytes` |
| `bytes.decode(encoding="utf-8", errors="strict")` | Convert bytes to text | `str` |

The `errors` option can be `"strict"` (raise error), `"ignore"` (skip bad characters) or `"replace"` (use a replacement mark).

---

## 7. My practical examples

### Example 1: Encode and decode

```python
word = "café"
encoded = word.encode("utf-8")
print(encoded)
print(len(word), len(encoded))
print(encoded.decode("utf-8"))
```

Output:

```text
b'caf\xc3\xa9'
4 5
café
```

### Example 2: Unicode in code

```python
name = "Mohak"
greeting = "नमस्ते " + name
print(greeting)
```

### Example 3: Handling bad bytes

```python
bad = b"abc\xff"
print(bad.decode("utf-8", errors="replace"))
```

### Example 4: Practice

Save a text file with an emoji using `encoding="utf-8"` and read it back.

---

## 8. Common mistakes

### Mistake 1: Opening files without an encoding

On some systems the default is not UTF-8, which causes strange results. Add `encoding="utf-8"`.

### Mistake 2: Mixing up `str` and `bytes`

`"a" + b"b"` raises a `TypeError`.

### Mistake 3: Using `errors="ignore"` carelessly

It hides data loss.

---

## 9. Edge cases

### 1. Length differs

`len("café")` is 4 characters, but its UTF-8 bytes are 5.

### 2. Byte Order Mark (BOM)

Some editors add an invisible BOM. Use `encoding="utf-8-sig"` to handle it.

### 3. Identifiers can be Unicode

Python allows names like `π = 3.14`, but plain ASCII names are easier to share.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Unicode | A universal list of characters and their numbers |
| UTF-8 | Common way of storing Unicode as bytes |
| ASCII | Older 128-character set |
| bytes | Raw byte data type |
| open() | Reads and writes files |
| UnicodeDecodeError | Error when bytes cannot be decoded |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can encode and decode text.
- [ ] I always set `encoding` when opening text files.
- [ ] I understand why `len` of text and bytes can differ.
