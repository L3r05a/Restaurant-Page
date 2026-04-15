import { createElement } from "./domHelpers.js";

export function createHome() {

    const container = createElement("div");

    const heading = createElement("h2", "Home");

    container.appendChild(heading);

    const div = createElement('div');

    const text = createElement ("p", "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae explicabo doloribus provident fuga officia repellendus! Aut nostrum quaerat aperiam fugit tenetur, voluptas perferendis recusandae eligendi ad neque quam vero magni.");

    div.appendChild(text);
    container.appendChild(div)
  

    return container;
}