type FormFieldProps = {
  /** Must match the `id` of the control passed as children. */
  htmlFor: string
  label: string
  children: React.ReactNode
}

export function FormField({ htmlFor, label, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}
