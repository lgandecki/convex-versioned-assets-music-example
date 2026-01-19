import { httpRouter } from "convex/server";
import { components } from "./_generated/api";
import { registerAssetFsRoutes } from "convex-versioned-assets";
import { auth } from "./auth";

const http = httpRouter();

  
auth.addHttpRoutes(http);
  
registerAssetFsRoutes(http, components.versionedAssets);

export default http;
