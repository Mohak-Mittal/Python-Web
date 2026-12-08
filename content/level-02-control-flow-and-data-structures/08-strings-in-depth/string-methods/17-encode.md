---
title: "encode()"
type: python-method
level: 2
topic: 8
tags: [encode]
---

## 1. What is it?

**`encode()` converts a string into bytes using an encoding (UTF-8 by default).**

```python
data = "café".encode()
print(data)
```

Output:

```text
b'caf\xc3\xa9'
```

---

## 2. Why does it exist?

Files, sockets and hashes work with bytes, not characters.

---

## 3. When should I use it?

Use it before writing binary data, sending text over the network, hashing text, or passing text to an API that needs bytes.

---

## 4. How does it work?

```python
s = "Hi €"
print(s.encode("utf-8"))                       # b'Hi \xe2\x82\xac'
print(s.encode("utf-16"))                      # with BOM
print(s.encode("ascii", errors="replace"))     # b'Hi ?'
print(s.encode("ascii", errors="ignore"))      # b'Hi '
```

### Errors

| Value | Behaviour |
|---|---|
| `strict` | Raise `UnicodeEncodeError` (default) |
| `ignore` | Drop unencodable characters |
| `replace` | Use `?` |
| `xmlcharrefreplace` | `&#8364;` |
| `backslashreplace` | `\u20ac` |

### Round trip

```python
print("नमस्ते".encode().decode())
```

---

## 5. Syntax and rules

```text
str.encode(encoding="utf-8", errors="strict")
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `encoding` | Name such as `"utf-8"`, `"ascii"`, `"latin-1"` |
| `errors` | How to handle failures |

Returns `bytes`.

---

## 7. My practical examples

### Example 1: Bytes length

```python
print(len("日本".encode("utf-8")))
```

Output:

```text
6
```

### Example 2: Hash

```python
import hashlib
print(hashlib.sha256("hello".encode()).hexdigest()[:10])
```

### Example 3: Safe ASCII

```python
print("naïve".encode("ascii", errors="xmlcharrefreplace"))
```

### Example 4: Practice

Encode a string in UTF-8 and UTF-16 and compare their lengths.

---

## 8. Common mistakes

### Mistake 1: Forgetting that the result is `bytes`

You cannot mix it with `str`.

### Mistake 2: Using `ascii` for non-English text

`UnicodeEncodeError`.

### Mistake 3: Ignoring `errors="ignore"` data loss.

---

## 9. Edge cases

### 1. UTF-16 and UTF-32 add a BOM.

### 2. `len` of bytes differs from characters.

### 3. Encoding names are case-insensitive.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| bytes.decode() | The reverse |
| Encoding and Decoding | Overview |
| Bytes versus Strings | The types |
| open(encoding=) | File I/O |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can encode with different encodings.
- [ ] I understand the `errors` options.
