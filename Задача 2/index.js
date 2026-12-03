const heights = [164, 157, 160, 143, 170];

const buttons = document.querySelector('.buttons');
const heightList = document.querySelector('.height-list');
const heightTemplate = document.querySelector('.height-template');

const renderHeights = (list) => {
    const items = list.map((height) => {
        const item = heightTemplate.content.cloneNode(true);
        item.querySelector('.height-item').textContent = height;
        return item;
    });
    heightList.replaceChildren(...items);
};

const actions = {
    add: () => {
        const value = prompt('Введите рост ученика')?.trim();
        if (value === undefined) return;

        if (!value) {
            alert('Рост не введён!');
            return;
        }

        if (!(+value > 0)) {
            alert('Рост должен быть положительным числом!');
            return;
        }

        heights.push(+value);
        renderHeights(heights);
    },
    filter: () => {
        const value = prompt('Введите минимальный рост')?.trim();
        if (value === undefined) return;

        if (!value) {
            renderHeights(heights);
            return;
        }

        const min = +value;

        if (isNaN(min)) {
            alert('Введите число!');
            return;
        }

        renderHeights(heights.filter((height) => height >= min));
    }
};

buttons.addEventListener('click', (e) => {
    actions[e.target.dataset.type]?.();
});

renderHeights(heights);
