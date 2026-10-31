---
description: Rule for keeping Tailwind CSS code DRY using @apply in index.css
---

# Tailwind CSS DRY Rule

Whenever writing or modifying React code using Tailwind CSS in this project:

1. **DRY Principle (Don't Repeat Yourself)**:
   - If multiple elements share the same set of Tailwind utility classes (e.g. form inputs, buttons, labels, cards, alerts), do NOT repeat long class lists on each element.
   - Group them into custom reusable classes.

2. **Use `@apply` in Main CSS**:
   - Define custom utility classes inside `src/index.css` using the `@apply` directive.
   - Use these custom classes directly in the JSX elements to keep components clean, readable, and consistent.
