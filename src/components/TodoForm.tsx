import { useId, useRef, useState, type FormEvent } from 'react'

/** Los datos que devuelve el formulario al enviarse. */
export interface TodoFormValues {
  title: string
  description: string
}

interface Props {
  onSubmit: (values: TodoFormValues) => void | Promise<void>
  initialValues?: TodoFormValues
  submitLabel?: string
  onCancel?: () => void
}

/**
 * Formulario reutilizable: sirve para CREAR una tarea (vacío)
 * y para EDITARLA (con initialValues).
 */
export default function TodoForm({
  onSubmit,
  initialValues,
  submitLabel = 'Agregar tarea',
  onCancel,
}: Props) {
  // useId genera ids únicos para enlazar cada <label> con su campo,
  // aunque haya varios formularios en la pantalla.
  const id = useId()
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
   // El ref es un segundo seguro contra el doble clic: cambia al instante,
  // mientras que el estado de React se actualiza un momento después.
  const submittingRef = useRef(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault() // evita que el navegador recargue la página
    if (submittingRef.current) return // ya se está guardando: ignoro el clic

     // Validación: el título es obligatorio.
    if (!title.trim()) {
      setError('El título es obligatorio.')
      return
    }
    setError(null)

     // Bloqueo el botón mientras se guarda (muestra "Guardando...").
    submittingRef.current = true
    setSubmitting(true)
    try {
      await onSubmit({ title: title.trim(), description: description.trim() })
        // Si estaba creando, limpio los campos para la siguiente tarea.
      if (!initialValues) {
        setTitle('')
        setDescription('')
      }
    } finally {
        // finally se ejecuta siempre (haya error o no): desbloqueo el botón.
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={`${id}-title`}>Título</label>
        <input
          id={`${id}-title`}
          placeholder="¿Qué tienes que hacer?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor={`${id}-desc`}>Descripción</label>
        <textarea
          id={`${id}-desc`}
          placeholder="Detalles (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Guardando...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel} disabled={submitting}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}