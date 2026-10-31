# Project Rules

## Tailwind CSS & DRY Principle

When writing or modifying components using Tailwind CSS in this project:

1. **Avoid Repeating Long Classes (DRY Principle)**:
   - When multiple elements share the same set of Tailwind classes (e.g., input fields, buttons, labels, badges, cards), do NOT repeat the long class strings on each element.
2. **Use `@apply` in `src/index.css`**:
   - Extract shared Tailwind styles into custom utility classes inside `src/index.css` using `@apply`.
   - Use the resulting custom class names in JSX components.
