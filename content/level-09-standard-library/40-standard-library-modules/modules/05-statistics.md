---
title: "statistics"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`statistics` computes basic statistics: mean, median, mode, variance and standard deviation.**

```python
import statistics as st
data = [2, 4, 4, 4, 5, 5, 7, 9]
print(st.mean(data), st.median(data), st.mode(data))
print(st.pstdev(data), round(st.stdev(data), 3), st.variance(data))
```

```text
5 4.5 4
2.0 2.138 4.571428571428571
```

---

## 2. Why does it exist?
Good for quick analysis of lists without installing NumPy. `pstdev` is for a whole population; `stdev` for a sample.

---

## 4. How does it work?
Also `fmean` (fast float mean), `quantiles`, `correlation`, `linear_regression` (3.10+). Empty data raises `StatisticsError`.
> 🧠 **Remember:** `stdev` divides by n-1, `pstdev` by n.

---

## 8. Common mistakes
### Mistake 1: Using `stdev` on one value
It needs at least two data points.

---

## 10. Related concepts
- math
- random
- collections

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
