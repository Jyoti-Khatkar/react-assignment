import { useBoxes } from '../context/BoxContext'
import { DESTINATIONS } from '../constants/destinations'
import { formatInr } from '../utils/currency'

export const BoxTable = () => {
  const { boxes, isLoading, error } = useBoxes()

  if (isLoading) {
    return <div className="card table-card">Loading boxes...</div>
  }

  if (error) {
    return (
      <div className="card table-card table-card--error">
        {error}. Please reload the page.
      </div>
    )
  }

  if (!boxes.length) {
    return (
      <div className="card table-card table-card--empty">
        No boxes captured yet. Add your first shipment from the Add Box view.
      </div>
    )
  }

  return (
    <div className="card table-card">
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Receiver name</th>
              <th>Weight (kg)</th>
              <th>Box colour</th>
              <th>Destination</th>
              <th>Shipping cost (INR)</th>
            </tr>
          </thead>
          <tbody>
            {boxes.map((box) => (
              <tr key={box.id}>
                <td>{box.receiverName}</td>
                <td>{box.weight.toFixed(2)}</td>
                <td>
                  <div className="color-chip">
                    <span
                      className="color-chip__swatch"
                      style={{ backgroundColor: box.boxColor.hex }}
                    />
                    <span>{box.boxColor.rgb}</span>
                  </div>
                </td>
                <td>{DESTINATIONS[box.destination].label}</td>
                <td>{formatInr(box.shippingCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-caption">
        Shipping cost is calculated as <code>weight * destination multiplier</code>.
      </p>
    </div>
  )
}

