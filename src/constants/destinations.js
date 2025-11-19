export const DESTINATIONS = {
  SWEDEN: { label: 'Sweden', multiplier: 7.35 },
  CHINA: { label: 'China', multiplier: 11.53 },
  BRAZIL: { label: 'Brazil', multiplier: 15.63 },
  AUSTRALIA: { label: 'Australia', multiplier: 50.09 },
}

export const destinationOptions = Object.entries(DESTINATIONS).map(
  ([key, value]) => ({
    value: key,
    label: value.label,
    multiplier: value.multiplier,
  }),
)

export const destinationKeys = Object.keys(DESTINATIONS)

