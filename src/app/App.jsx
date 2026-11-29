import AppRouter from "./router/AppRouter";
import Header from "../shared/components/layout/Header";
import Footer from "../shared/components/layout/Footer";

function App() {
  return (
    <>
      <Header />

      <AppRouter />

      <Footer />
    </>
  );
}

export default App;
