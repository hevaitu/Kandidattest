import { formatAnswerLabel } from "../utils/format-label.js";

const q12Cards = [
  {
    key: "a",
    image: "figma-road-bike-transparent.png?v=transparent-bg",
    imageClass: "q12-card-image--road-bike"
  },
  {
    key: "b",
    image: "figma-cargo-bike-transparent.png?v=transparent-bg",
    imageClass: "q12-card-image--cargo-bike"
  },
  {
    key: "c",
    image: "figma-minister-car.png?v=transparent-bg",
    imageClass: "q12-card-image--minister-car"
  },
  {
    key: "d",
    image: "figma-city-bike-transparent.png?v=transparent-bg",
    imageClass: "q12-card-image--city-bike"
  },
  {
    key: "e",
    image: "figma-retro-bike-transparent.png?v=transparent-bg",
    imageClass: "q12-card-image--retro-bike"
  },
  {
    key: "f",
    image: "figma-taxi.png?v=transparent-bg",
    imageClass: "q12-card-image--taxi"
  }
];

export function renderQ12Slide({ slide, options, onAnswer }) {
  const section = document.createElement("section");
  section.className = "slide q12-slide";
  section.setAttribute("aria-labelledby", "q12-title");

  section.innerHTML = `
    <h2 class="q12-title" id="q12-title">${slide.text}</h2>
    <div class="q12-options" role="radiogroup" aria-labelledby="q12-title">
      ${options.map((option, index) => {
        const card = q12Cards[index];
        return `
          <button class="q12-card q12-card--${card.key}" type="button" data-value="${option.value}" aria-label="${option.label}">
            <span class="q12-card-copy">${formatAnswerLabel(option.label)}</span>
            <img
              class="q12-card-image ${card.imageClass}"
              src="./assets/images/slides/slide-12/${card.image}"
              alt=""
              aria-hidden="true"
            >
          </button>
        `;
      }).join("")}
    </div>
    <div class="q12-progress-strip" aria-hidden="true">
      ${Array.from({ length: 16 }, (_, index) => `
        <span class="q12-progress-segment ${index < 11 ? "is-active" : ""}"></span>
      `).join("")}
    </div>
  `;

  section.querySelectorAll(".q12-card").forEach((button) => {
    button.addEventListener("click", () => {
      section.querySelectorAll(".q12-card").forEach((option) => {
        option.classList.remove("is-selected");
      });
      button.classList.add("is-selected");
      onAnswer(button.dataset.value);
    });
  });

  return section;
}
