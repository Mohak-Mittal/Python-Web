---
title: "CSV Reading"
type: python-concept
level: 4
topic: 20
tags: [csv-reading]
---

## 1. What is it?

**CSV reading uses `csv.reader` (rows as lists) or `csv.DictReader` (rows as dictionaries keyed by the header).**

```python
import csv

with open("people.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], int(row["age"]))
```

---

## 2. Why does it exist?

Tabular data must be read row by row and converted to useful types.

---

## 3. When should I use it?

Use `DictReader` when a header exists (clearer), `reader` for headerless or positional data.

---

## 4. How does it work?

### reader

```python
import csv, io
data = "name,age\nAsha,21\nRavi,25\n"
for row in csv.reader(io.StringIO(data)):
    print(row)               # ['name', 'age'] ...
```

### DictReader

```python
rows = list(csv.DictReader(io.StringIO(data)))
print(rows[0])               # {'name': 'Asha', 'age': '21'}
print(csv.DictReader(io.StringIO(data)).fieldnames)
```

### No header

```python
csv.DictReader(f, fieldnames=["name", "age"])
```

### Skip header with `reader`

```python
reader = csv.reader(f)
header = next(reader)
```

### Convert types

```python
people = [{"name": r["name"], "age": int(r["age"])} for r in csv.DictReader(f)]
```

### Missing / extra values

`restkey` and `restval` control extra and missing fields in `DictReader`.

### Different delimiter

```python
csv.reader(f, delimiter=";")
```

### Memory

Both are lazy iterators: good for big files. Do not call `list()` on huge files.

---

## 5. Syntax and rules

```text
csv.reader(f, delimiter=",")   csv.DictReader(f, fieldnames=None)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum a column

```python
import csv, io
data = "item,price\npen,10\nbook,250\n"
print(sum(int(r["price"]) for r in csv.DictReader(io.StringIO(data))))
```

### Example 2: Skip header

```python
r = csv.reader(io.StringIO(data))
next(r)
print(list(r))
```

### Example 3: Headerless

```python
r = csv.DictReader(io.StringIO("1,2\n3,4"), fieldnames=["a", "b"])
print(list(r))
```

### Example 4: Practice

Read a CSV of students and marks and print the average mark.

---

## 8. Common mistakes

### Mistake 1: Forgetting to skip the header with `reader`.

### Mistake 2: Forgetting type conversion.

### Mistake 3: Reading huge files into lists.

---

## 9. Edge cases

### 1. `DictReader` returns dicts (ordered, Python 3.8+).

### 2. Blank lines give empty lists with `reader`.

### 3. BOM may appear in the first header: use `utf-8-sig`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| csv Module | Overview |
| CSV Writing | The reverse |
| TSV | Tab-separated |
| pandas.read_csv | Analysis |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read CSV in both styles.
- [ ] I convert values to proper types.
