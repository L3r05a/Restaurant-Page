export function createElement(type, text) {

    const element = document.createElement(type);
    element.textContent = text;
    
    return element;
};
