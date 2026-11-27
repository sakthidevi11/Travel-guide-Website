// Small interactions for the static Suntrail Travel website.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  menuButton.querySelector(".sr-only").textContent = "Open navigation menu";
}

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
  menuButton.querySelector(".sr-only").textContent = isExpanded
    ? "Open navigation menu"
    : "Close navigation menu";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});

// Filter the destination cards by their displayed name.
const searchInput = document.querySelector("#destination-search");
const destinationCards = [...document.querySelectorAll("[data-destination-card]")];
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.name.toLocaleLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  noResults.hidden = visibleCount > 0;
  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "destination" : "destinations"} found.`
    : "";
});

// Let a destination or package link preselect a destination in the enquiry form.
const destinationSelect = document.querySelector("#destination");
document.querySelectorAll("[data-destination-link], [data-package-link]").forEach((link) => {
  link.addEventListener("click", () => {
    destinationSelect.value = link.dataset.destinationLink || link.dataset.packageLink;
  });
});

const enquiryForm = document.querySelector("#enquiry-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error") },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error") },
  { input: destinationSelect, error: document.querySelector("#destination-error") },
];

function validateField(field) {
  const { input, error } = field;
  const value = input.value.trim();
  let message = "";

  if (!value) {
    message = input === destinationSelect ? "Please choose a destination." : "Please fill in this field.";
  } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = "Enter a valid email address, like name@example.com.";
  }

  error.textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

fields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    if (error.textContent) validateField({ input, error });
  });
  input.addEventListener("change", () => {
    if (error.textContent) validateField({ input, error });
  });
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.hidden = true;

  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    fields.find((field) => field.input.getAttribute("aria-invalid") === "true").input.focus();
    return;
  }

  // This is a front-end demonstration only: no enquiry is sent or saved.
  const name = document.querySelector("#name").value.trim();
  formFeedback.textContent = `Thanks, ${name}! Your details look good. This demo doesn't send or store enquiries.`;
  formFeedback.hidden = false;
  formFeedback.focus();
  enquiryForm.reset();
  fields.forEach(({ input }) => input.setAttribute("aria-invalid", "false"));
});
