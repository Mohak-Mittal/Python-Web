---
title: "csv"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`csv` reads and writes comma-separated files correctly, including quotes and commas inside fields.**

```python
import csv, io
buf = io.StringIO()
w = csv.writer(buf)
w.writerow(["name", "note"]); w.writerow(["Ada", "likes, commas"])
print(buf.getvalue().strip().splitlines())
rows = list(csv.DictReader(io.StringIO("a,b\n1,2\n3,4\n")))
print(rows)
```

```text
['name,note', 'Ada,"likes, commas"']
[{'a': '1', 'b': '2'}, {'a': '3', 'b': '4'}]
```

---

## 2. Why does it exist?
Never split on commas yourself: quoted fields break that. `DictReader` and `DictWriter` use column names.

---

## 4. How does it work?
When opening files, pass `newline=""` and an `encoding`. All values are read as strings; convert them yourself. Use `delimiter="\t"` for TSV.
> 💡 **Tip:** `csv.DictReader` makes code self-documenting.

---

## 8. Common mistakes
### Mistake 1: `line.split(",")`
Fails for `"a, b"` inside quotes.

---

## 10. Related concepts
- json
- open()
- sqlite3

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
