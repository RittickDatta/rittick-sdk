import { renderToString } from "react-dom/server";
import { App } from "./main.js";

const start = performance.now();
export const markup = renderToString(<App />);
export const renderMilliseconds = performance.now() - start;
