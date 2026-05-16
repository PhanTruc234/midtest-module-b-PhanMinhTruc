const categories = [
    { id: 1, name: "Chuyên mục 1" },
    {
        id: 2,
        name: "Chuyên mục 2",
        children: [
            { id: 4, name: "Chuyên mục 2.1" },
            {
                id: 5,
                name: "Chuyên mục 2.2",
                children: [
                    { id: 10, name: "Chuyên mục 2.2.1" },
                    { id: 11, name: "Chuyên mục 2.2.2" },
                    { id: 12, name: "Chuyên mục 2.2.3" },
                ],
            },
            { id: 6, name: "Chuyên mục 2.3" },
        ],
    },
    {
        id: 3,
        name: "Chuyên mục 3",
        children: [
            { id: 7, name: "Chuyên mục 3.1" },
            { id: 8, name: "Chuyên mục 3.2" },
            { id: 9, name: "Chuyên mục 3.3" },
        ]
    }
]
const transferSelect = (categories = [], level = 1) => {
    let content = ""
    categories.map((item) => {
        if (level === 1) {
            content += `
            <option value=${item.id}>
                ${item.name}
            </option>
        `
        }
        if (level === 2) {
            content += `
            <option value=${item.id}>
                |--${item.name}
            </option>
        `
        }
        if (level === 3) {
            content += `
            <option value=${item.id}>
                |--|--${item.name}
            </option>
        `
        }
        if (item.children) {
            const l = transferSelect(item.children, level + 1)
            content += l
        }
    })
    return content;
}
const content = transferSelect(categories)
const html = `
    <select>
        ${content}
    </select>
`;
document.write(html)
console.log(transferSelect(categories))