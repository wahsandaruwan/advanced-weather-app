import { useQuery } from "@tanstack/react-query"
import { getWeather } from "./api"

const App = () => {
  const {data} = useQuery({
    queryKey: ['weather'],
    queryFn: () => getWeather({lat: 37.7749, lon: -122.4194}),
  })
  return <>
    {JSON.stringify(data)}
  </>
}

export default App
