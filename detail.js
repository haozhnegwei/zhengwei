const params = new URLSearchParams(window.location.search);
const slug = params.get("category") || CATEGORIES[0].slug;
const category = CATEGORIES.find((item) => item.slug === slug) || CATEGORIES[0];

const title = document.getElementById("detailTitle");
const count = document.getElementById("detailCount");
const description = document.getElementById("detailDescription");
const gallery = document.getElementById("detailGallery");

document.title = `${category.title} - ZHENGWEI WORKS`;
title.textContent = category.title;
count.textContent = `${category.items.length} WORKS`;
description.textContent = category.description;

gallery.innerHTML = category.items.map((item) => `
  <figure class="detail-item">
    <img src="${item.src}" alt="${item.title}" loading="lazy" />
    <figcaption>${item.title}</figcaption>
  </figure>
`).join("");
