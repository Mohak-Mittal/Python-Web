---
title: "email"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `email` package builds and parses email messages, including headers, text, HTML and attachments.**

```python
from email.message import EmailMessage
msg = EmailMessage()
msg["From"], msg["To"], msg["Subject"] = "a@x.org", "b@y.org", "Hi"
msg.set_content("Plain text body")
msg.add_alternative("<p>HTML body</p>", subtype="html")
print(msg["Subject"], msg.get_content_type(), [p.get_content_type() for p in msg.iter_parts()])
```

```text
Hi multipart/alternative ['text/plain', 'text/html']
```

---

## 2. Why does it exist?
It only builds and parses messages; sending is done with `smtplib`. `EmailMessage` is the modern API.

---

## 4. How does it work?
`msg.add_attachment(data, maintype=..., subtype=..., filename=...)` attaches files. `email.message_from_bytes` parses raw mail.
> 💡 **Tip:** use `EmailMessage`, not the older `MIMEText` classes.

---

## 8. Common mistakes
### Mistake 1: Expecting `email` to send mail
Pass the message to `smtplib`.

---

## 10. Related concepts
- smtplib
- imaplib
- html

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
