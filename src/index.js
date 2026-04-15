import "./styles.css";

import {createHome} from "./home.js";

import {createMenu} from "./menu.js"

import {createAbout} from "./about.js";


const content = document.getElementById("content");

const nav = document.querySelector("nav");

function render(page) {

    while (content.firstChild) {
        content.removeChild(content.firstChild);
    }

    content.appendChild(page());
}

render(createHome);

const pages = {
    home: createHome,
    menu: createMenu,
    about: createAbout,
};

nav.addEventListener ("click", (e) => {

    const button = e.target.closest('button');

    if (!button) return;

    const selected = button.dataset.page;

    const page = pages[selected];

    render(page);
});




