fetch('data.csv')
    .then(response => response.text())
    .then(data => {
        const rows = data.split('\n');
        const tableBody = document.querySelector('#product-sales tbody');
        rows.forEach((row, index) => {
            if (index === 0) return; // Skip header row
            const cols = row.split(',');
            if (cols.length === 2) {
                const tr = document.createElement('tr');
                const tdProduct = document.createElement('td');
                const tdSales = document.createElement('td');
                tdProduct.textContent = cols[0];
                tdSales.textContent = cols[1];
                tr.appendChild(tdProduct);
                tr.appendChild(tdSales);
                tableBody.appendChild(tr);
            }
        });
    })
    .catch(error => console.error('Error fetching data:', error));