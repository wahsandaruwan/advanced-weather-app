import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components";
import { ThemeProvider } from "./context/theme-provider";
import { WeatherDashboard, IndividualCity } from "./pages";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <ThemeProvider defaultTheme="dark">
          <Layout>
            <Routes>
              <Route path="/" element={<WeatherDashboard />} />
              <Route
                path="/individual-city/:cityName"
                element={<IndividualCity />}
              />
            </Routes>
          </Layout>
        </ThemeProvider>
      </BrowserRouter>
    </>
  );
};

export default App;
