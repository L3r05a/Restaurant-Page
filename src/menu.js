import { createElement } from "./domHelpers.js";

export function createMenu() {

let menuItems = ['Pizza', 'Pasta', 'Abbacchio', 'Patate'];

const container = createElement("div");

const text = createElement("h2", "Menu");


const list = createElement("ul");


menuItems.forEach((item) => {
    const listItem = createElement("li", item);

    list.appendChild(listItem);

container.appendChild(text);

container.appendChild(list);

    
});

return container;
};