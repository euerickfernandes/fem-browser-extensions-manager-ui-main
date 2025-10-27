const extensionsList = document.querySelector('[data-extensions-list]');

const ExtensionItem = (index, logo, name, description, isActive) => {
    const itemHTML = `
        <div class="item-top">
            <img 
                alt="${name} Logo"
                class="logo" 
                src="${logo}" 
            >

            <div class="item-name-description">
                <h2 class="name">${name}</h2>

                <p class="description">${description}</p>
            </div>
        </div>

        <div class="item-bottom">
            <button class="remove-button" data-remove-button>Remove</button>
            
            <label class="active-toggle-label" for="active-toggle-${index}">
                <input 
                    id="active-toggle-${index}"
                    class="active-toggle-input"
                    type="checkbox" 
                >
            </label>
        </div>
    `;

    const extensionItem = document.createElement('li');
    extensionItem.innerHTML = itemHTML;

    return extensionItem;
}

fetch('./data.json')
    .then(response => {
        if(!response.ok)
            throw new Error('Error reading JSON file');

        return response.json();
    })
    .then(data => {
        data.forEach((item, index) => {
            console.log(item);
            const extensionItem = ExtensionItem(index, item.logo, item.name, item.description, item.isActive);
            console.log(extensionItem);
            extensionsList.appendChild(extensionItem);
        });
    })
