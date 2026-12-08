---
title: "Unicode Normalization"
type: python-concept
level: 2
topic: 8
tags: [unicode-normalization]
---

## 1. What is it?

**Unicode normalization converts text with multiple possible representations into one standard form so equal-looking strings compare equal.**

```python
import unicodedata

a = "é"            # one code point (U+00E9)
b = "e\u0301"      # e + combining accent
print(a == b)                                  # False
print(unicodedata.normalize("NFC", b) == a)    # True
```

---

## 2. Why does it exist?

The same visible letter can be stored in different ways. Without normalising, searches, comparisons and dictionary keys may fail for text that looks identical.

---

## 3. When should I use it?

Normalise user input before comparing, storing, deduplicating or using text as keys.

---

## 4. How does it work?

| Form | Meaning |
|---|---|
| `NFC` | Compose: combine letters with accents into single characters (common default) |
| `NFD` | Decompose: split into base letter + combining marks |
| `NFKC` | Compose and replace "compatibility" characters (such as `ﬁ` → `fi`, `²` → `2`) |
| `NFKD` | Decompose with compatibility mapping |

```python
import unicodedata

s = "ﬁancé"
print(unicodedata.normalize("NFKC", s))        # fiancé
print(len("é"), len(unicodedata.normalize("NFD", "é")))     # 1 2
```

### Remove accents

```python
def strip_accents(text):
    nfd = unicodedata.normalize("NFD", text)
    return "".join(c for c in nfd if not unicodedata.combining(c))

print(strip_accents("café déjà"))       # cafe deja
```

### Case-insensitive comparison

```python
def same(a, b):
    n = lambda s: unicodedata.normalize("NFKC", s).casefold()
    return n(a) == n(b)
```

---

## 5. Syntax and rules

```text
unicodedata.normalize(form, string)
unicodedata.combining(char)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Equal after NFC

```python
import unicodedata
x = "Ame\u0301lie"
y = "Am\u00e9lie"
print(x == y, unicodedata.normalize("NFC", x) == y)
```

### Example 2: Superscript digits

```python
import unicodedata
print(unicodedata.normalize("NFKC", "x²"))
```

Output:

```text
x2
```

### Example 3: Count visible letters (rough)

```python
import unicodedata
t = unicodedata.normalize("NFC", "re\u0301sume\u0301")
print(len(t))
```

### Example 4: Practice

Write a function that makes usernames comparable by normalising and case-folding.

---

## 8. Common mistakes

### Mistake 1: Comparing raw user text

Equal-looking strings may differ.

### Mistake 2: Using NFKC when you must keep exact characters

It changes meaning in some cases.

### Mistake 3: Forgetting to normalise before hashing

Different hashes for the same visible text.

---

## 9. Edge cases

### 1. NFC and NFD are reversible; NFKC/NFKD may lose information.

### 2. Not all text has a composed form.

### 3. Normalisation does not fix homoglyph attacks (look-alike characters).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Unicode | Code points |
| casefold() | Case-insensitive comparison |
| String Comparison | Equality rules |
| unicodedata | Standard module |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can normalise text with `unicodedata.normalize`.
- [ ] I can remove accents safely.
