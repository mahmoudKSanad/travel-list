export default function Stats({ items }) {
    const numItems = items.length
    const packedItems = items.filter(item => item.packed === true).length

    if (numItems === 0) return <p className="stats"><em>
        Start Adding Some items to your packing list
    </em></p>
    return <footer className="stats">
        <em>
            {numItems === packedItems ? ` You Got everything! Ready to go ✈` : `🧳 You Have ${numItems} items on your list, and you already packed ${packedItems} (${Math.round((packedItems / numItems) * 100)}%) `}
        </em>

    </footer>
}