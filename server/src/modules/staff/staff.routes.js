import Staff from "./staff.model.js";

import {
  createContentRouter
} from "../_moduleFactory.js";

export default createContentRouter(
  Staff,
  {
    folder: "staff",
    fileCategory: "image",
    assetField: "photo"
  }
);