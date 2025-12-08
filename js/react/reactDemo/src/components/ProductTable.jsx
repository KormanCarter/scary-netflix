export default function ProductTable({ products = [] }) {
    const rows = [];
    let lastCategory = null;

    products.forEach((product) => {
        if (product.category !== lastCategory) {
            rows.push(
                <tr key={`cat-${product.category}`}>
                    <td colSpan="2">{product.category}</td>
                </tr>
            );
            lastCategory = product.category;
        }

        rows.push(
            <tr key={product.name}>
                <td>{product.name}</td>
                <td>{product.price}</td>
            </tr>
        );
    });

    return (
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                {rows}
            </tbody>
        </table>
    )
}
