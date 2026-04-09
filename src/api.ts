const API_KEY = import.meta.env.VITE_API_KEY
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const getWeather = async ({lat, lon}:{lat: number, lon: number}) => {
  const response = await fetch(
    `${API_BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
  )
  if (!response.ok) {
    throw new Error('Failed to fetch weather data')
  }
  const data =  await response.json()
  return data
}