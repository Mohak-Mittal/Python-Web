---
title: "Scheduling"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**Scheduling means running tasks at chosen times or intervals.**

```python
import time
tasks = [(0.02, "second"), (0.01, "first")]
for delay, name in sorted(tasks):
    time.sleep(delay)
    print(name)
```

```text
first
second
```

---

## 2. Why does it exist?
Examples: run a backup nightly, retry in 5 seconds, poll every minute.

---

## 4. How does it work?
In the standard library: `sched`, `threading.Timer`, and `asyncio.call_later`. For recurring production jobs use cron, systemd timers or libraries like APScheduler.
> 💡 **Tip:** use the OS scheduler for jobs that must survive restarts.

---

## 8. Common mistakes
### Mistake 1: A `while True: sleep()` loop for long-term schedules
It drifts and dies with the process.

---

## 10. Related concepts
- sched Module
- Signals
- queue Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
