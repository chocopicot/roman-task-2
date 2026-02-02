import Router from "./router";
import HomePage from "./pages/HomePage";
import { NewsInfoProvider } from "./newsInfoContext";
import NewsPage from "./pages/NewsPage";
import Author from "./pages/author";

function App() {
  const routes = {
    "/": HomePage,
    "/news": NewsPage,
    "/author": Author,
    404: () => <div>Страница не найдена</div>,
  };
  return (
    <NewsInfoProvider>
      <Router routes={routes} />
    </NewsInfoProvider>
  );
}

export default App;
