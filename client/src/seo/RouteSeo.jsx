import { useLocation } from "react-router-dom";
import { resolveRouteSeo } from "./config.js";
import useSeo from "./useSeo.js";

export default function RouteSeo() {
  const { pathname } = useLocation();
  const seo = resolveRouteSeo(pathname);

  useSeo(seo ?? {});

  return null;
}
