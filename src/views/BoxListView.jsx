import { BoxTable } from '../components/BoxTable'

export const BoxListView = () => (
  <section className="view">
    <header className="view__header">
      <h1>Captured boxes</h1>
      <p>
        Review every shipment, check its colour and destination, and confirm the
        total shipping cost before dispatch.
      </p>
    </header>
    <BoxTable />
  </section>
)

