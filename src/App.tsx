import { BrowserRouter } from "react-router-dom"
import Layout from "./components/layout"
import { ThemeProvider } from "./context/theme-provider"

const App = () => {
  return <>
    <BrowserRouter>
    <ThemeProvider>
      <Layout>Hello</Layout>
    </ThemeProvider>
    </BrowserRouter>
  </>
}

export default App
