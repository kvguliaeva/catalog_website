import { renderToString } from "react-dom/server";
import { App } from "./app/App";
export { routes, pageMetadata } from "./app/routes";
export const render = (path: string) => renderToString(<App path={path} />);
