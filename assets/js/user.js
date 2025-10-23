const tbody = document.getElementById("userBody");

fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => {
    if (!response.ok) throw new Error("Lỗi kết nối API");
    return response.json();
  })
  .then(data => {
    data.forEach(user => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
      `;
      tbody.appendChild(row);
    });
  })
  .catch(error => {
    tbody.innerHTML = `<tr><td colspan="2" style="color:red; text-align:center;">${error.message}</td></tr>`;
  });
