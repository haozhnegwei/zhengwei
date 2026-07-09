const CATEGORIES = [
  {
    slug: "natural-scene",
    title: "NATURAL SCENE",
    description: "Natural product scenes with grass, stones and soft outdoor light.",
    cover: "assets/photos/project-01.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-06.jpg", "work-07.jpg", "work-08.jpg", "work-09.jpg", "work-10.jpg", "work-12.jpg"]
  },
  {
    slug: "dark-tech",
    title: "DARK TECH",
    description: "High-contrast technology visuals with black backgrounds and cinematic lighting.",
    cover: "assets/photos/project-02.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg", "work-07.jpg", "work-08.jpg", "work-09.jpg", "work-10.jpg", "work-11.jpg", "work-13.jpg", "work-14.jpg"]
  },
  {
    slug: "pastel-studio",
    title: "PASTEL STUDIO",
    description: "Clean studio product layouts with light backgrounds and soft color palettes.",
    cover: "assets/photos/project-03.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg", "work-07.jpg", "work-08.jpg", "work-09.jpg", "work-10.jpg", "work-11.jpg", "work-12.jpg", "work-13.jpg", "work-14.jpg", "work-15.jpg", "work-16.jpg", "work-17.jpg", "work-18.jpg", "work-19.jpg"]
  },
  {
    slug: "desk-charging",
    title: "DESK CHARGING",
    description: "Charging, cable and workspace use scenes for product function storytelling.",
    cover: "assets/photos/project-04.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg", "work-07.jpg", "work-08.jpg", "work-09.jpg", "work-10.jpg", "work-11.jpg", "work-12.jpg"]
  },
  {
    slug: "outdoor-lifestyle",
    title: "OUTDOOR LIFESTYLE",
    description: "Picnic, travel, snow and outdoor lifestyle product compositions.",
    cover: "assets/photos/project-05.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg", "work-07.jpg", "work-09.jpg", "work-10.jpg"]
  },
  {
    slug: "blue-airflow",
    title: "BLUE AIRFLOW",
    description: "Blue light, wind-flow and transparent internal structure visuals.",
    cover: "assets/photos/project-06.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg", "work-07.jpg"]
  },
  {
    slug: "warm-energy",
    title: "WARM ENERGY",
    description: "Orange-red heating, energy and dramatic warm-light product renders.",
    cover: "assets/photos/project-07.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-06.jpg", "work-07.jpg", "work-08.jpg", "work-09.jpg", "work-10.jpg", "work-13.jpg"]
  },
  {
    slug: "transparent-tech",
    title: "TRANSPARENT TECH",
    description: "Exploded views, transparent layers and technical product-detail compositions.",
    cover: "assets/photos/project-09.jpg",
    files: ["work-01.jpg", "work-02.jpg", "work-03.jpg", "work-04.jpg", "work-05.jpg", "work-06.jpg"]
  }
].map((category) => ({
  ...category,
  items: category.files.map((file, index) => ({
    src: `assets/categories/${category.slug}/${file}`,
    title: `${category.title} ${String(index + 1).padStart(2, "0")}`
  }))
}));
