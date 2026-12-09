---
title: "xml"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `xml` package reads and writes XML; `xml.etree.ElementTree` is the usual tool.**

```python
import xml.etree.ElementTree as ET
root = ET.fromstring("<lib><book id='1'>Dune</book><book id='2'>Emma</book></lib>")
print([(b.get("id"), b.text) for b in root.findall("book")])
new = ET.SubElement(root, "book", id="3"); new.text = "Ulysses"
print(ET.tostring(root, encoding="unicode"))
```

```text
[('1', 'Dune'), ('2', 'Emma')]
<lib><book id="1">Dune</book><book id="2">Emma</book><book id="3">Ulysses</book></lib>
```

---

## 2. Why does it exist?
`find`, `findall`, `iter`, `.attrib`, `.text` navigate the tree. `ET.parse(file)` loads files.

---

## 4. How does it work?
Standard XML parsers can be vulnerable to entity-expansion attacks ("billion laughs"); use the `defusedxml` package for untrusted XML.
> ⚠️ **Watch out:** don't parse untrusted XML with the standard parsers.

---

## 8. Common mistakes
### Mistake 1: Parsing untrusted XML with `ElementTree`
Use `defusedxml`.

---

## 10. Related concepts
- json
- html
- Security and Safe Python Programming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
