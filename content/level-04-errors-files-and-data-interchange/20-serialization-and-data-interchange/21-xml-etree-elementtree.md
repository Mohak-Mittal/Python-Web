---
title: "xml.etree.ElementTree"
type: python-concept
level: 4
topic: 20
tags: [xml-etree-elementtree]
---

## 1. What is it?

**`xml.etree.ElementTree` is Python's standard module for parsing and building XML as a tree of `Element` objects.**

```python
import xml.etree.ElementTree as ET

xml = "<lib><book id='1'><title>Python</title></book></lib>"
root = ET.fromstring(xml)
for book in root.findall("book"):
    print(book.get("id"), book.find("title").text)
```

Output:

```text
1 Python
```

---

## 2. Why does it exist?

It gives a simple, Pythonic way to navigate and modify XML.

---

## 3. When should I use it?

Use it for small to medium XML. For XPath, validation or huge files consider `lxml` or `iterparse`.

---

## 4. How does it work?

### Parse

```python
tree = ET.parse("books.xml")        # from file
root = tree.getroot()
root = ET.fromstring(text)           # from string
```

### Navigate

```python
root.tag                 # tag name
root.attrib              # dict of attributes
root.text                # text inside
for child in root: ...   # children
root.find("book")        # first matching child
root.findall("book")     # list of matching children
root.iter("title")       # all descendants named title
root.findtext("book/title")
root.get("id", "none")
```

### Limited XPath

```python
root.findall(".//book[@id='1']")
root.findall("./book/title")
```

### Build and write

```python
root = ET.Element("lib")
book = ET.SubElement(root, "book", id="2")
ET.SubElement(book, "title").text = "Java"
ET.indent(root)                          # Python 3.9+
print(ET.tostring(root, encoding="unicode"))
ET.ElementTree(root).write("out.xml", encoding="utf-8", xml_declaration=True)
```

### Modify

```python
book.set("id", "3")
root.remove(book)
```

### Large files

```python
for event, elem in ET.iterparse("big.xml", events=("end",)):
    if elem.tag == "item":
        process(elem)
        elem.clear()
```

### Namespaces

```python
ns = {"x": "http://example.com/ns"}
root.findall("x:item", ns)
```

### Security

Not safe against malicious XML; use `defusedxml.ElementTree` for untrusted data.

---

## 5. Syntax and rules

```text
ET.parse()   ET.fromstring()   Element.find()   findall()   iter()   ET.SubElement()   ET.tostring()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read values

```python
import xml.etree.ElementTree as ET
root = ET.fromstring("<a><n>1</n><n>2</n></a>")
print(sum(int(n.text) for n in root.iter("n")))
```

### Example 2: Build

```python
root = ET.Element("people")
p = ET.SubElement(root, "person", name="Asha")
p.text = "student"
print(ET.tostring(root, encoding="unicode"))
```

### Example 3: Attributes

```python
root = ET.fromstring('<a x="1" y="2"/>')
print(root.attrib)
```

### Example 4: Practice

Parse an RSS-like XML string and print each item's title and link.

---

## 8. Common mistakes

### Mistake 1: Forgetting `.text` can be `None`.

### Mistake 2: Namespace prefixes in tag names.

### Mistake 3: Parsing untrusted XML unsafely.

---

## 9. Edge cases

### 1. `tail` holds text after an element.

### 2. `Element` truthiness depends on children (avoid `if elem:`).

### 3. `ET.indent` needs Python 3.9+.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| XML | The format |
| configparser | Other config tools |
| lxml | Richer third-party library |
| JSON | Alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can parse and build XML with ElementTree.
- [ ] I handle namespaces and `None` text.
