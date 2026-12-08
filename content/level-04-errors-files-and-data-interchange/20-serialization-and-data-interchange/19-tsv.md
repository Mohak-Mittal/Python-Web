---
title: "TSV"
type: python-concept
level: 4
topic: 20
tags: [tsv]
---

## 1. What is it?

**TSV (Tab-Separated Values) is like CSV but uses a tab character between fields. It avoids most quoting problems because tabs rarely appear inside text.**

```python
import csv

with open("data.tsv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f, delimiter="\t").writerow(["name", "city"])
```

---

## 2. Why does it exist?

Text often contains commas but rarely tabs, so TSV needs less escaping. Many scientific and database tools use it.

---

## 3. When should I use it?

Use it for data with many commas (text, addresses), for bioinformatics files and for quick exports.

---

## 4. How does it work?

### With the csv module

```python
import csv

# reading
with open("data.tsv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f, delimiter="\t"):
        print(row)

# shortcut dialect
csv.reader(f, dialect="excel-tab")

# writing
csv.writer(f, delimiter="\t")
```

### With DictReader

```python
rows = list(csv.DictReader(f, delimiter="\t"))
```

### Manual (only if you control the data)

```python
line = "Asha\t21\tDelhi"
print(line.split("\t"))
```

### Pitfalls

- Tabs inside values still need quoting.
- Editors may turn tabs into spaces.
- `.tsv` has no strict standard.

### With pandas

```python
import pandas as pd
df = pd.read_csv("data.tsv", sep="\t")
```

---

## 5. Syntax and rules

```text
csv.reader(f, delimiter="\t")   dialect="excel-tab"
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parse a string

```python
import csv, io
print(list(csv.reader(io.StringIO("a\tb\tc"), delimiter="\t")))
```

### Example 2: Write

```python
buf = io.StringIO()
csv.writer(buf, delimiter="\t").writerow(["x", "y z", "1"])
print(repr(buf.getvalue()))
```

### Example 3: Dialect

```python
print("excel-tab" in csv.list_dialects())
```

### Example 4: Practice

Convert a CSV file to TSV.

---

## 8. Common mistakes

### Mistake 1: Splitting on spaces instead of tabs.

### Mistake 2: Editors replacing tabs.

### Mistake 3: Tabs inside fields without quoting.

---

## 9. Edge cases

### 1. `excel-tab` dialect exists.

### 2. The extension may be `.tsv` or `.tab`.

### 3. Quoting still applies when needed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| CSV | Comma version |
| csv Module | Tools |
| CSV Reading / Writing | Details |
| File Encoding | Text issues |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write TSV.
- [ ] I know the `excel-tab` dialect.
