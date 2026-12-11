import Topper from "./toppers.model.js";

import {
  createContentRouter
} from "../_moduleFactory.js";

export default createContentRouter(
  Topper,
  {
    folder: "toppers",
    fileCategory: "image",
    assetField: "photo"
  }
);