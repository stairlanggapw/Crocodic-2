const apiURL = "https://jsonplaceholder.typicode.com/users";

async function displayUsers() {
    const userList = document.getElementById("user-list");
    const errorMessage = document.getElementById("error-message");

    userList.innerHTML = `
        <tr>
            <td colspan="4">Loading...</td>
        </tr>
    `;

    errorMessage.textContent = "";

    try {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();

        userList.innerHTML = "";

        users.forEach((user, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.address.city}</td>
            `;

            userList.appendChild(row);
        });

    } catch (error) {
        userList.innerHTML = "";

        errorMessage.textContent =
            "Failed to load users. Check your internet connection.";

        console.error(error);
    }
}

displayUsers();

document
    .getElementById("refresh-btn")
    .addEventListener("click", displayUsers);