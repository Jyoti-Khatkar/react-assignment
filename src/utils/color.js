const parseHex = (value) => value.replace('#', '')

export const hexToRgb = (hexValue) => {
  const sanitized = parseHex(hexValue)
  const bigint = Number.parseInt(sanitized, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255

  return `rgb(${r}, ${g}, ${b})`
}

export const buildColorValue = (hexValue) => ({
  hex: hexValue,
  rgb: hexToRgb(hexValue),
})

