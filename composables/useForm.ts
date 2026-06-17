import { ref, reactive, computed } from 'vue'

interface FormErrors {
  [key: string]: string
}

interface FormField {
  value: string
  error?: string
}

interface FormFields {
  [key: string]: FormField
}

export function useForm<T extends Record<string, any>>(
  initialValues: T,
  onSubmit?: (values: T) => Promise<void> | void,
  validate?: (values: T) => FormErrors
) {
  const fields = reactive<FormFields>({})
  const errors = ref<FormErrors>({})
  const loading = ref(false)
  const touched = reactive<Record<string, boolean>>({})

  // Initialize fields
  Object.keys(initialValues).forEach(key => {
    fields[key] = { value: initialValues[key] || '', error: undefined }
  })

  const values = computed(() => {
    const result: any = {}
    Object.keys(fields).forEach(key => {
      result[key] = fields[key].value
    })
    return result as T
  })

  const updateField = (name: keyof T, value: string) => {
    if (fields[name as string]) {
      fields[name as string].value = value
      if (validate) {
        const newErrors = validate(values.value)
        errors.value = newErrors
        if (fields[name as string]) {
          fields[name as string].error = newErrors[name as string]
        }
      }
    }
  }

  const setFieldTouched = (name: string) => {
    touched[name] = true
  }

  const setError = (name: string, error: string) => {
    errors.value[name] = error
    if (fields[name]) {
      fields[name].error = error
    }
  }

  const setErrors = (newErrors: FormErrors) => {
    errors.value = newErrors
    Object.keys(newErrors).forEach(key => {
      if (fields[key]) {
        fields[key].error = newErrors[key]
      }
    })
  }

  const reset = () => {
    Object.keys(initialValues).forEach(key => {
      fields[key].value = initialValues[key] || ''
      fields[key].error = undefined
    })
    errors.value = {}
    Object.keys(touched).forEach(key => {
      touched[key] = false
    })
  }

  const handleSubmit = async (e?: Event) => {
    if (e) {
      e.preventDefault()
    }

    Object.keys(fields).forEach(key => {
      touched[key] = true
    })

    if (validate) {
      const newErrors = validate(values.value)
      errors.value = newErrors

      if (Object.keys(newErrors).length > 0) {
        Object.keys(newErrors).forEach(key => {
          if (fields[key]) {
            fields[key].error = newErrors[key]
          }
        })
        return
      }
    }

    if (onSubmit) {
      loading.value = true
      try {
        await onSubmit(values.value)
      } catch (err: any) {
        errors.value.submit = err.message || 'An error occurred'
      } finally {
        loading.value = false
      }
    }
  }

  const getFieldProps = (name: keyof T) => ({
    modelValue: fields[name as string]?.value || '',
    error: fields[name as string]?.error || '',
    'onUpdate:modelValue': (v: string) => updateField(name, v),
    onBlur: () => setFieldTouched(name as string)
  })

  return {
    fields,
    values,
    errors,
    loading,
    touched,
    updateField,
    setFieldTouched,
    setError,
    setErrors,
    reset,
    handleSubmit,
    getFieldProps
  }
}
