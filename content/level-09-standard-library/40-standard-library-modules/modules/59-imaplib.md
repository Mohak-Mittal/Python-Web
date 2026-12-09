---
title: "imaplib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`imaplib` reads email from an IMAP server: list folders, search and fetch messages.**

```python
import imaplib, email

with imaplib.IMAP4_SSL("imap.example.com") as m:
    m.login("user", "app-password")
    m.select("INBOX")
    _, ids = m.search(None, "UNSEEN")
    for num in ids[0].split()[:3]:
        _, data = m.fetch(num, "(RFC822)")
        msg = email.message_from_bytes(data[0][1])
        print(msg["Subject"])
```

---

## 2. Why does it exist?
It speaks the low-level IMAP commands, so responses come back as bytes and tuples. Use `IMAP4_SSL` for encrypted connections.

---

## 4. How does it work?
Searches use IMAP syntax (`"FROM", "ada"`, `"UNSEEN"`). Parse messages with the `email` package.
> 💡 **Tip:** for friendlier APIs try the third-party `imapclient` library.

---

## 8. Common mistakes
### Mistake 1: Using plain `IMAP4`
Prefer `IMAP4_SSL`.

---

## 10. Related concepts
- smtplib
- email
- ssl

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
