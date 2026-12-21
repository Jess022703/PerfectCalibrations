// These ranges are illustrative, independent of the laboratory's service limits.
export const instruments = [
  {
    id: "electrical", min: 0, max: 24, digits: 2, unit: "V",
    en: ["Electrical", "Digital multimeter"], es: ["Eléctricos", "Multímetro digital"],
    icon: "M14 2 4 14h7l-1 8 10-12h-7z",
  },
  {
    id: "temperature", min: -20, max: 120, digits: 1, unit: "°C",
    en: ["Temperature", "Probe thermometer"], es: ["Temperatura", "Termómetro de sonda"],
    icon: "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Zm3-5v8m6-13h3m-3 4h2m-2 4h3",
  },
  {
    id: "pressure", min: 0, max: 10, digits: 1, unit: "bar",
    en: ["Pressure", "Pressure gauge"], es: ["Presión", "Manómetro"],
    icon: "M3 18a10 10 0 1 1 18 0H3ZM12 5v2m-6 1 1.5 1.5M18 9l-5 5m0 1a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
  },
  {
    id: "dimensions", min: 0, max: 25, digits: 3, unit: "mm",
    en: ["Dimensions", "Digital micrometer"], es: ["Dimensiones", "Micrómetro digital"],
    icon: "m2 16 14-14 6 6-14 14Zm4-4 3 3m0-6 2 2m1-5 3 3",
  },
  {
    id: "mass", min: 0, max: 200, digits: 4, unit: "g",
    en: ["Mass", "Precision balance"], es: ["Masa", "Balanza de precisión"],
    icon: "M4 20 7 8h10l3 12ZM9 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0Z",
  },
  {
    id: "humidity", min: 0, max: 100, digits: 1, unit: "% RH",
    en: ["Humidity", "Hygrometer"], es: ["Humedad", "Higrómetro"],
    icon: "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Zm-3 13a3 3 0 0 0 3 3",
  },
  {
    id: "speed", min: 0, max: 3600, digits: 0, unit: "rpm",
    en: ["Rotation", "Optical tachometer"], es: ["Rotación", "Tacómetro óptico"],
    icon: "M3 12a9 9 0 1 1 3 6.7M3 7v5h5m7 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  },
  {
    id: "gas", min: 0, max: 2000, digits: 0, unit: "ppm",
    en: ["Gas", "CO₂ meter"], es: ["Gas", "Medidor de CO₂"],
    icon: "M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 0-3-3M3 16h10a3 3 0 1 1-3 3",
  },
] as const;

export type Instrument = typeof instruments[number];
