import { useMemo, useState } from 'react'

import { destinationOptions } from '../constants/destinations'
import { buildColorValue } from '../utils/color'
import { useBoxes } from '../context/BoxContext'

const initialState = {
  receiverName: '',
  weight: '',
  boxColor: '#2563eb',
  destination: '',
}

export const BoxForm = () => {
  const { saveBox, isSaving } = useBoxes()
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState()

  const destinationPlaceholder = useMemo(
    () => ({ value: '', label: 'Select destination' }),
    [],
  )

  const currentColor = useMemo(
    () => buildColorValue(form.boxColor),
    [form.boxColor],
  )

  const handleFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setStatusMessage(undefined)
  }

  const handleWeightChange = (value) => {
    if (!value) {
      handleFieldChange('weight', '')
      return
    }

    const numeric = Number(value)
    if (Number.isNaN(numeric)) return

    if (numeric < 0) {
      setErrors((prev) => ({
        ...prev,
        weight: 'Weight cannot be negative. Reset to zero.',
      }))
      handleFieldChange('weight', '0')
      return
    }

    handleFieldChange('weight', value)
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.receiverName.trim()) {
      nextErrors.receiverName = 'Receiver name is required.'
    }

    if (!form.weight) {
      nextErrors.weight = 'Weight is required.'
    } else if (Number(form.weight) === 0) {
      nextErrors.weight = 'Weight must be greater than zero.'
    }

    if (!form.destination) {
      nextErrors.destination = 'Destination is required.'
    }

    return { valid: Object.keys(nextErrors).length === 0, nextErrors }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const { valid, nextErrors } = validate()
    if (!valid) {
      setErrors(nextErrors)
      return
    }

    try {
      await saveBox({
        receiverName: form.receiverName.trim(),
        weight: Number(form.weight),
        destination: form.destination,
        boxColor: buildColorValue(form.boxColor),
      })
      setForm(initialState)
      setStatusMessage('Box saved successfully.')
    } catch (error) {
      setStatusMessage(
        error instanceof Error
          ? error.message
          : 'Unable to save box. Please retry.',
      )
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="form-field">
          <span>Receiver name</span>
          <input
            type="text"
            value={form.receiverName}
            onChange={(event) =>
              handleFieldChange('receiverName', event.target.value)
            }
            placeholder="e.g. Priya Sharma"
          />
          {errors.receiverName ? (
            <span className="form-error">{errors.receiverName}</span>
          ) : null}
        </label>

        <label className="form-field">
          <span>Weight (kg)</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={form.weight}
            onChange={(event) => handleWeightChange(event.target.value)}
            placeholder="2.5"
          />
          {errors.weight ? (
            <span className="form-error">{errors.weight}</span>
          ) : (
            <span className="form-hint">Enter value greater than zero</span>
          )}
        </label>

        <label className="form-field">
          <span>Box colour</span>
          <div className="color-picker">
            <input
              type="color"
              value={form.boxColor}
              onChange={(event) =>
                handleFieldChange('boxColor', event.target.value)
              }
              aria-label="Pick a box colour"
            />
            <span className="color-preview">{currentColor.rgb}</span>
          </div>
        </label>

        <label className="form-field">
          <span>Destination country</span>
          <select
            value={form.destination}
            onChange={(event) =>
              handleFieldChange('destination', event.target.value)
            }
          >
            <option value={destinationPlaceholder.value} disabled>
              {destinationPlaceholder.label}
            </option>
            {destinationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.multiplier} INR / box)
              </option>
            ))}
          </select>
          {errors.destination ? (
            <span className="form-error">{errors.destination}</span>
          ) : null}
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save box'}
        </button>
        {statusMessage ? (
          <span className="form-status">{statusMessage}</span>
        ) : null}
      </div>
    </form>
  )
}

