async function loadRegistrations() {

    try {

        const response = await fetch("http://localhost:5000/registrations");

        const registrations = await response.json();

        document.getElementById("totalCount").innerText = registrations.length;

        const tableBody = document.getElementById("tableBody");

        tableBody.innerHTML = "";

        registrations.forEach((student) => {

            tableBody.innerHTML += `

            <tr>

                <td>${student.name}</td>

                <td>${student.roll}</td>

                <td>${student.college}</td>

                <td>${student.department}</td>

                <td>${student.event}</td>

                <td>${student.payment}</td>

                <td>

                    <button class="delete-btn"
                    onclick="deleteRegistration('${student._id}')">

                    Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(error){

        console.log(error);

    }

}

loadRegistrations();
async function deleteRegistration(id) {

    const confirmDelete = confirm("Are you sure you want to delete this registration?");

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`http://localhost:5000/registration/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        alert(result.message);

        loadRegistrations();

    } catch (error) {

        console.log(error);

        alert("Error deleting registration.");

    }

}