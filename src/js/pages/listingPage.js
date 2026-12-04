import { renderHeader } from "../ui/header.js";

renderHeader();

// "Back to listings" goes back to the feed with the same search/filter/sort
const backLink = document.getElementById("backLink");
const feedSearch = sessionStorage.getItem("feedSearch") ?? "";
backLink.href = `${import.meta.env.BASE_URL}${feedSearch}`;
