import { renderHeader } from "../ui/header.js";
import { requireLogin } from "../utils/authGuard.js";

if (requireLogin()) {
  renderHeader();
}
