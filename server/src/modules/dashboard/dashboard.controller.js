import { asyncHandler } from "../../utils/asyncHandler.js";

import { ApiResponse } from "../../utils/ApiResponse.js";

import Staff from "../staff/staff.model.js";

import Achievement from "../achievements/achievements.model.js";

import GalleryItem from "../gallery/gallery.model.js";

import Topper from "../toppers/toppers.model.js";

import Announcement from "../announcements/announcements.model.js";

import HeroSlide from "../hero/hero.model.js";

export const getStats = asyncHandler(
  async (req, res) => {
    const models = [
      Staff,
      Achievement,
      GalleryItem,
      Topper,
      Announcement,
      HeroSlide
    ];

    const keys = [
      "staff",
      "achievements",
      "gallery",
      "toppers",
      "announcements",
      "heroSlides"
    ];

    const counts = await Promise.all(
      models.map(async (Model) => {
        const [total, published] = await Promise.all([
          Model.countDocuments(),

          Model.countDocuments({
            isPublished: true
          })
        ]);

        return {
          total,
          published
        };
      })
    );

    const stats = Object.fromEntries(
      keys.map((key, index) => [
        key,
        counts[index]
      ])
    );

    stats.totalContent = counts.reduce(
      (sum, item) => sum + item.total,
      0
    );

    stats.totalPublished = counts.reduce(
      (sum, item) => sum + item.published,
      0
    );

    res.status(200).json(
      new ApiResponse(
        200,
        stats,
        "Dashboard statistics fetched"
      )
    );
  }
);