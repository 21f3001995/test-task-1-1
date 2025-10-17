fetch('data.csv')
    .then(response => response.text())
    .then(data => {
        const rows = data.split('\n').slice(1);
        const tableBody = document.querySelector('#product-sales tbody');
        rows.forEach(row => {
            const cols = row.split(',');
            if (cols.length > 1) {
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
    .catch(error => console.error('Error loading the CSV file:', error));