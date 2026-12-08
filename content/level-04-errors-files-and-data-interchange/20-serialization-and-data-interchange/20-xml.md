---
title: "XML"
type: python-concept
level: 4
topic: 20
tags: [xml]
---

## 1. What is it?

**XML (eXtensible Markup Language) is a text format that stores data in nested tags. It is used for documents, configuration and many older APIs and file formats (RSS, SVG, Office files).**

```xml
<library>
  <book id="1">
    <title>Python Basics</title>
    <price currency="INR">499</price>
  </book>
</library>
```

---

## 2. Why does it exist?

XML describes hierarchical data with attributes and text, and has strong tools for validation (schemas) and transformation (XSLT).

---

## 3. When should I use it?

Use XML when a system or file format requires it. Prefer JSON for new APIs.

---

## 4. How does it work?

### Parts

| Part | Example |
|---|---|
| Element | `<title>...</title>` |
| Attribute | `id="1"` |
| Text | `Python Basics` |
| Comment | `<!-- note -->` |
| Namespace | `xmlns:x="http://..."` |
| Declaration | `<?xml version="1.0" encoding="UTF-8"?>` |

### Rules

- Exactly one root element.
- Tags must be properly nested and closed.
- Case-sensitive.
- Attribute values in quotes.
- Special characters escaped: `&lt;` `&gt;` `&amp;` `&quot;` `&apos;`.

### Well-formed vs valid

- **Well-formed:** follows the syntax rules.
- **Valid:** also follows a schema (DTD, XSD).

### Python tools

`xml.etree.ElementTree` (simple), `lxml` (fast, XPath, XSLT; third party), `xml.dom.minidom`, `xml.sax`.

### Security

Untrusted XML can be abused (entity expansion). Use `defusedxml` for untrusted input.

### XML vs JSON

| | XML | JSON |
|---|---|---|
| Size | verbose | compact |
| Types | text only | basic types |
| Attributes | yes | no |
| Comments | yes | no |
| Schemas | strong | optional |

---

## 5. Syntax and rules

```text
<tag attribute="value">text</tag>
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parse

```python
import xml.etree.ElementTree as ET
root = ET.fromstring("<a><b>text</b></a>")
print(root.tag, root[0].text)
```

### Example 2: Escaping

```python
from xml.sax.saxutils import escape
print(escape("a < b & c"))
```

### Example 3: Malformed

```python
try:
    ET.fromstring("<a><b></a>")
except ET.ParseError as e:
    print("bad xml")
```

### Example 4: Practice

Write an XML document describing three students with ids and names.

---

## 8. Common mistakes

### Mistake 1: Unclosed tags.

### Mistake 2: Unescaped `&` and `<`.

### Mistake 3: Parsing untrusted XML without protection.

---

## 9. Edge cases

### 1. Namespaces change tag names (`{uri}tag`).

### 2. Whitespace between tags is text (tail).

### 3. XML can have mixed content.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| xml.etree.ElementTree | Python parser |
| JSON | Alternative |
| configparser / tomllib | Config formats |
| HTML (Level 09) | Related markup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write simple XML.
- [ ] I know the security note.
