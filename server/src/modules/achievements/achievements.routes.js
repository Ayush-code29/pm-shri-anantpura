import Achievement from "./achievements.model.js";

import {
  createContentRouter
} from "../_moduleFactory.js";

export default createContentRouter(
  Achievement,
  {
    folder: "achievements",
    fileCategory: "image",
    assetField: "media"
  }
);