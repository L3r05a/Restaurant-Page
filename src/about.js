import { createElement } from "./domHelpers.js";

export function createAbout() {

    const container = createElement("div");
    const heading = createElement("h2", "About");

    const div = createElement("div");

    const text = createElement("p", "We've been around longer than salmonella.");

    div.appendChild(text);
    container.appendChild(heading);
    container.appendChild(div)

    return container;
}