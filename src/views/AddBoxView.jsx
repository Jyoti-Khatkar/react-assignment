import { BoxForm } from '../components/BoxForm'

export const AddBoxView = () => (
  <section className="view">
    <header className="view__header">
      <h1>Add shipping box</h1>
      <p>
        Capture receiver details, weight, colour, and destination. Shipping cost
        is calculated automatically when you save the record.
      </p>
    </header>
    <BoxForm />
  </section>
)

