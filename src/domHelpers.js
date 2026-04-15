export function createElement(type, text) {

    

    const element = document.createElement(type);

    
    if(text !== undefined) {
    element.textContent = text;
    };
    
    return element;
};
