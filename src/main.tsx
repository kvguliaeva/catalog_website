import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./app/App";
import { site } from "./shared/config/site";
import { pageMetadata } from "./app/routes";
import "./shared/styles/tokens.css";
import "./shared/styles/global.css";
import "./shared/styles/pages.css";
const root = document.getElementById("root")!;
const declaredPath = root.dataset.page;
const path =
  declaredPath && declaredPath !== "__PAGE__"
    ? declaredPath
    : decodeURI(window.location.pathname)
        .replace(site.base, "")
        .replace(/^\/+/, "")
        .replace(/(?:index\.html)?$/, "");
const page = <App path={path && !path.endsWith("/") ? `${path}/` : path} />;
if (root.querySelector("main")) hydrateRoot(root, page);
else {
  createRoot(root).render(page);
  document.title = pageMetadata(path).title;
}
