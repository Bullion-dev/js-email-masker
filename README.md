 # JS Email Masker (Improved)

A privacy utility that hides the middle characters of an email username while preserving the domain. 

## 📝 Features
- **Dynamic Masking:** Automatically scales the number of asterisks based on username length.
- **Short Name Protection:** Specifically handles usernames with 1 or 2 characters to prevent script errors.
- **Domain Preservation:** Keeps the `@domain.com` fully visible for context.

## 🛠️ The Logic
The script uses a conditional check to determine how to mask the name:

- **For names > 2 characters:** It keeps the first and last letters and masks everything in between.
- **For names ≤ 2 characters:** It shows the first letter and masks the rest with a single asterisk.



## 💻 Example Usage
```javascript
maskEmail("apple.pie@gmail.com"); // Output: a*******e@gmail.com
maskEmail("hi@gmail.com");        // Output: h*@gmail.com
maskEmail("a@gmail.com");         // Output: a*@gmail.com