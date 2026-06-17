# ✅ Developer Checklist - Reusable Components & Composables

## 📝 Ketika Membuat Komponen Baru

### Pre-Development
- [ ] Identify apakah ini akan dipakai di multiple places
- [ ] Sketch component props & emits structure
- [ ] Define component responsibility (single responsibility)
- [ ] Check existing components yang bisa di-reuse

### During Development
- [ ] Create component dengan TypeScript interface untuk props
- [ ] Add proper JSDoc comments untuk props & emits
- [ ] Handle edge cases (empty state, loading, error)
- [ ] Test keyboard accessibility
- [ ] Test responsive design
- [ ] Add error boundaries jika perlu

### Post-Development
- [ ] Create storybook story (jika pakai Storybook)
- [ ] Add unit tests
- [ ] Update REUSABLE_COMPONENTS.md
- [ ] Add example di EXAMPLES.md
- [ ] Export di index.ts

---

## 📝 Ketika Membuat Composable Baru

### Pre-Development
- [ ] Identify logic yang bisa direusable
- [ ] Define clear interface (functions, returns)
- [ ] Plan untuk error handling
- [ ] Think tentang side effects

### During Development
- [ ] Use TypeScript interfaces untuk return values
- [ ] Add JSDoc comments untuk semua functions
- [ ] Handle edge cases
- [ ] Make sure tidak ada tight coupling

### Post-Development
- [ ] Write unit tests
- [ ] Create usage example
- [ ] Update REUSABLE_COMPONENTS.md
- [ ] Add example di EXAMPLES.md
- [ ] Export di index.ts

---

## 📝 Ketika Membuat Utility Function Baru

### Development Checklist
- [ ] Keep function pure (no side effects)
- [ ] Add TypeScript types
- [ ] Add JSDoc comments
- [ ] Handle edge cases
- [ ] Write unit tests
- [ ] Add example usage
- [ ] Export di index.ts

---

## 📝 Component Best Practices

### ✅ DO:
- ✅ Use slots untuk flexibility
- ✅ Accept props dari parent
- ✅ Emit events untuk parent communication
- ✅ Keep components small & focused
- ✅ Use v-bind untuk prop spreading
- ✅ Define prop types dengan interface
- ✅ Use computed untuk derived state
- ✅ Handle loading & error states
- ✅ Make components accessible
- ✅ Use semantic HTML

### ❌ DON'T:
- ❌ Hardcode data di component
- ❌ Mutate props directly
- ❌ Create side effects di setup
- ❌ Use magic strings/numbers
- ❌ Ignore TypeScript warnings
- ❌ Skip accessibility
- ❌ Create overly complex components
- ❌ Couple to specific data structures
- ❌ Forget to handle edge cases
- ❌ Use setTimeout untuk async operations

---

## 📝 Composable Best Practices

### ✅ DO:
- ✅ Keep logic pure
- ✅ Return reactive values
- ✅ Handle errors gracefully
- ✅ Make composables independent
- ✅ Use clear naming (useXxx pattern)
- ✅ Type return values
- ✅ Add JSDoc comments
- ✅ Handle cleanup jika ada subscriptions
- ✅ Avoid global side effects
- ✅ Make it easy to test

### ❌ DON'T:
- ❌ Make composables dependent on each other
- ❌ Create side effects unnecessarily
- ❌ Use setTimeout untuk polling
- ❌ Mutate external state
- ❌ Mix concerns (UI logic + business logic)
- ❌ Create tight coupling
- ❌ Forget to handle errors
- ❌ Return non-reactive values
- ❌ Use magic values
- ❌ Skip TypeScript types

---

## 📝 File Organization Checklist

### Component File Structure
```vue
<!-- Template (top) -->
<template>
  <!-- Main content -->
</template>

<!-- Script (bottom) -->
<script setup lang="ts">
// Imports
import type { Props } from './types'

// Types/Interfaces
interface Props { }
interface Emits { }

// Props
const props = defineProps<Props>()

// Emits
const emits = defineEmits<Emits>()

// State
const state = ref()
const computed = computed()

// Methods
const method = () => {}

// Lifecycle
onMounted(() => {})
</script>
```

### Naming Conventions
- [ ] Components: PascalCase (FormInput.vue)
- [ ] Composables: useXxx pattern (useForm.ts)
- [ ] Utilities: camelCase functions (validateEmail)
- [ ] Types: PascalCase interfaces (FormProps)
- [ ] Constants: UPPER_SNAKE_CASE (DEFAULT_SIZE)

---

## 📝 Import/Export Checklist

### Use index.ts untuk exports
- [ ] Export all components
- [ ] Export all composables
- [ ] Export all utilities
- [ ] Export all types

### Import dari index
```typescript
// ✅ GOOD
import { FormInput, useForm, isValidEmail } from '@/index'

// ❌ AVOID
import FormInput from '@/components/FormInput.vue'
import { useForm } from '@/composables/useForm'
import { isValidEmail } from '@/utils/validators'
```

---

## 📝 Testing Checklist

### Unit Tests for Components
- [ ] Test renders with props
- [ ] Test v-model binding
- [ ] Test emitted events
- [ ] Test slots
- [ ] Test error states
- [ ] Test loading states
- [ ] Test accessibility

### Unit Tests for Composables
- [ ] Test return values
- [ ] Test methods
- [ ] Test reactivity
- [ ] Test error handling
- [ ] Test cleanup

### Unit Tests for Utilities
- [ ] Test with valid inputs
- [ ] Test with invalid inputs
- [ ] Test edge cases
- [ ] Test type correctness

---

## 📝 Documentation Checklist

### README/Docs
- [ ] Add component description
- [ ] List all props
- [ ] List all emits
- [ ] List all slots
- [ ] Add usage example
- [ ] Add code snippet

### Storybook (if applicable)
- [ ] Create story for component
- [ ] Add all variants
- [ ] Add interactive controls
- [ ] Add documentation

### JSDoc Comments
- [ ] Function description
- [ ] Parameter types
- [ ] Return type
- [ ] Example usage

---

## 📝 Performance Checklist

- [ ] No unnecessary re-renders
- [ ] Memoize expensive computations
- [ ] Use lazy loading jika perlu
- [ ] Optimize images
- [ ] Use v-show vs v-if appropriately
- [ ] Track performance metrics

---

## 📝 Accessibility (a11y) Checklist

### Forms
- [ ] All inputs have associated labels
- [ ] Error messages linked to inputs
- [ ] Required fields marked
- [ ] Proper ARIA attributes

### Buttons
- [ ] Keyboard accessible
- [ ] Proper focus states
- [ ] Descriptive text or aria-label

### Messages/Alerts
- [ ] Proper role attribute
- [ ] Screen reader friendly
- [ ] Keyboard dismissible

### General
- [ ] Color not only method of indication
- [ ] Sufficient contrast ratio
- [ ] Keyboard navigation works
- [ ] Tested with screen reader

---

## 📝 Code Review Checklist

### Before Submitting PR
- [ ] Code follows conventions
- [ ] No TypeScript errors
- [ ] No console errors/warnings
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No hardcoded values
- [ ] Props validated
- [ ] Error handling included
- [ ] Accessibility checked
- [ ] Mobile responsive

---

## 📞 Quick Reminders

1. **Always think: Can this be reused?**
2. **Keep components small & focused**
3. **Use composables for logic**
4. **Type everything with TypeScript**
5. **Document your code**
6. **Test important functionality**
7. **Accessibility matters**
8. **Performance is features**
9. **Code for the next developer**
10. **Ship it! 🚀**

---

## 📚 Resources

- REUSABLE_COMPONENTS.md - Full API docs
- EXAMPLES.md - Code examples
- REFACTORING_SUMMARY.md - Overview
- Vue 3 Docs: https://vuejs.org
- TypeScript Docs: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com

---

Generated with ❤️ for better code quality
