import HeroSlide from "./hero.model.js";

import {
  createContentRouter
} from "../_moduleFactory.js";

export default createContentRouter(
  HeroSlide,
  {
    folder: "hero",
    fileCategory: "image",
    assetField: "media",
    allowNoFile: false
  }
);