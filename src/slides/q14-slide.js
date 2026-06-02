import { formatAnswerLabel } from "../utils/format-label.js";

const q14Cards = [
  {
    key: "a",
    imageClass: "tea",
    imageSrc: "./assets/images/slides/slide-14/tea.png",
    imageAlt: "Te"
  },
  {
    key: "b",
    imageClass: "ben-jerrys",
    imageSrc: "./assets/images/slides/slide-14/ben-jerrys.png",
    imageAlt: "Ben & Jerrys Chunky Monkey"
  },
  {
    key: "c",
    imageClass: "cola-zero",
    imageSrc: "./assets/images/slides/slide-14/cola-zero.png",
    imageAlt: "Cola Zero"
  },
  {
    key: "d",
    imageClass: "coffee",
    imageSrc: "./assets/images/slides/slide-14/coffee.png",
    imageAlt: "Kaffe"
  },
  {
    key: "e",
    imageClass: "carlsberg",
    imageSrc: "./assets/images/slides/slide-14/carlsberg.png",
    imageAlt: "Carlsberg på flaske"
  },
  {
    key: "f",
    imageClass: "booster",
    imageSrc: "./assets/images/slides/slide-14/booster.png",
    imageAlt: "Sour Cherry Booster"
  }
];

export function renderQ14Slide({ slide, options, onAnswer }) {
  const section = document.createElement("section");
  section.className = "slide q14-slide";
  section.setAttribute("aria-labelledby", "q14-title");

  section.innerHTML = `
    <h2 class="q14-title" id="q14-title">${slide.title}</h2>
    <p class="q14-prompt">${slide.text}</p>
    <div class="q14-options" role="radiogroup" aria-labelledby="q14-title">
      ${options.map((option, index) => {
        const card = q14Cards[index];
        return `
          <button class="q14-card q14-card--${card.key}" type="button" data-value="${option.value}">
            <span class="q14-card-copy q14-card-copy--${card.key}">${formatAnswerLabel(option.label)}</span>
            <img
              class="q14-card-image q14-card-image--${card.imageClass}"
              src="${card.imageSrc}"
              alt="${card.imageAlt}"
            >
          </button>
        `;
      }).join("")}
    </div>
    <div class="q14-progress-strip" aria-hidden="true">
      ${Array.from({ length: 16 }, (_, index) => `
        <span class="q14-progress-segment ${index < 6 ? "is-active" : ""}"></span>
      `).join("")}
    </div>
  `;

  section.querySelectorAll(".q14-card").forEach((button) => {
    button.addEventListener("click", () => {
      section.querySelectorAll(".q14-card").forEach((option) => {
        option.classList.remove("is-selected");
      });
      button.classList.add("is-selected");
      onAnswer(button.dataset.value);
    });
  });

  return section;
}
