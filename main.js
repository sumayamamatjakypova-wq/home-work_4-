const usersContainer = document.querySelector(".users");

const loadUsers = async () => {
  try {
    const response = await fetch(" https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Ошибка загрузки данных");
    }

    const users = await response.json();

    users.forEach((user) => {
      usersContainer.innerHTML += `
        <div class="card">
          <h2>${user.name}</h2>
          <p>Email: ${user.email}</p>
          <p>Город: ${user.address.city}</p>
          <p>Телефон: ${user.phone}</p>
          <p>Компания: ${user.company.name}</p>
        </div>
      `;
    });
  } catch (error) {
    usersContainer.innerHTML = `<h2>Ошибка: ${error.message}</h2>`;
  }
};

loadUsers();