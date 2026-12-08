import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Home } from "../pages/Home";
import { Catalog } from "../pages/Catalog";
import { DesignDetails } from "../pages/DesignDetails";
import { Services } from "../pages/Services";
import { About } from "../pages/About";
import { Contact } from "../pages/Contact";
import { NotFound } from "../pages/NotFound";
import { catalog } from "../services/catalog";
import {
  FavoritesProvider,
  FavoritesStorageNotice,
} from "../features/favorites";
export function App({ path }: { path: string }) {
  let page;
  if (path === "") page = <Home />;
  else if (path === "catalog/") page = <Catalog />;
  else if (path === "services/") page = <Services />;
  else if (path === "about/") page = <About />;
  else if (path === "faq/") page = <Contact />;
  else if (path.startsWith("designs/")) {
    const design = catalog.bySlug(path.split("/")[1]);
    page = design ? <DesignDetails design={design} /> : <NotFound />;
  } else page = <NotFound />;
  return (
    <FavoritesProvider>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <Header path={path} />
      <FavoritesStorageNotice />
      <main id="main-content" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </FavoritesProvider>
  );
}
