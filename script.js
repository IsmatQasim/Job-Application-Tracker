const tableBody = document.getElementById("tableBody");

const openModalBtn = document.getElementById("openModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModal");
const saveBtn = document.getElementById("saveBtn");

const inputCompany = document.getElementById("inputCompany");
const inputRole = document.getElementById("inputRole");
const inputDate = document.getElementById("inputDate");
const inputStatus = document.getElementById("inputStatus");

const countApplied = document.getElementById("count-applied");
const countInterview = document.getElementById("count-interview");
const countOffered = document.getElementById("count-offered");
const countRejected = document.getElementById("count-rejected");
const searchInput = document.getElementById('searchInput')
const filter = document.getElementById('filter')

//!variables
let applications = JSON.parse(localStorage.getItem('data')) || [];
let editId = null;
let searchText = "";
let selectedStatus = "all";

//!Modal Functions
function openModal() {
    modalOverlay.style.display = "flex";

}
function closeModal() {
    modalOverlay.style.display = "none";
    editId = null;
    saveBtn.textContent = "Save";
    clearInputs();

}
function clearInputs() {
    inputCompany.value = "";
    inputRole.value = "";
    inputDate.value = "";
    inputStatus.value = "";
}
function handleSave() {
    if (!inputCompany.value || !inputRole.value || !inputDate.value) {
        alert("Please fill all fields");
        return;
    }


    if (!editId) {
        const data = {
            id: Math.random().toString(36).slice(2, 9),
            company: inputCompany.value,
            role: inputRole.value,
            date: inputDate.value,
            status: inputStatus.value
        }
        applications.push(data)

    }
    else {
        let app = applications.find(a => a.id === editId);
        if (!app) return;

        app.company = inputCompany.value;
        app.role = inputRole.value;
        app.date = inputDate.value;
        app.status = inputStatus.value;
        editId = null
        saveBtn.textContent = "Save";


    }
    localStorage.setItem('data', JSON.stringify(applications));
    closeModal();
    renderTable();
}

//!show table
function renderTable(data) {
    let list = data || applications;

    let applied = 0;
    let interview = 0;
    let offered = 0;
    let rejected = 0;
    tableBody.innerHTML = "";

    if (list.length === 0) {
        tableBody.innerHTML = `
            <tr id="emptyRow">
                <td colspan="5">
                    <div class="empty-state">
                        No applications yet — add your first one above
                    </div>
                </td>
            </tr>
        `;
    } else {

        list.forEach((element) => {

            const status = element.status?.toLowerCase().trim();

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${element.company}</td>
                <td>${element.role}</td>
                <td>${element.date}</td>
                <td>${element.status}</td>
                <td><button class="btn-delete" data-id="${element.id}">Delete</button>
                <button class="btn-edit" data-id="${element.id}">Edit</button></td>
            `;

            tableBody.appendChild(row);

            if (status === "applied") applied++;
            else if (status === "interview") interview++;
            else if (status === "offered") offered++;
            else if (status === "rejected") rejected++;
        });
    }

    countApplied.textContent = applied;
    countInterview.textContent = interview;
    countOffered.textContent = offered;
    countRejected.textContent = rejected;
}
//!delete
tableBody.addEventListener('click', function (e) {

    if (e.target.classList.contains('btn-delete')) {

        const id = e.target.dataset.id;
        let confirmed = window.confirm('Do you want to delete this Application?');
        if (confirmed) {
            applications = applications.filter(app => app.id !== id);
            localStorage.setItem('data', JSON.stringify(applications));
            renderTable();
        }
    }
    //!edit
    if (e.target.classList.contains('btn-edit')) {
        const id = e.target.dataset.id;
        editId = id;
        saveBtn.textContent = "Update";

        const editApp = applications.find(function (val) {
            return val.id === id;

        })
        if (!editApp) return;
        inputCompany.value = editApp.company;
        inputRole.value = editApp.role;
        inputDate.value = editApp.date;
        inputStatus.value = editApp.status;

        openModal()
    }
});

function applyFilter() {
    let list = applications;
    if (searchText) {
        list = list.filter(function (app) {
            return ((app.company || "").toLowerCase().includes(searchText) || (app.role || "").toLowerCase().includes(searchText));
        })

    }
    if (selectedStatus !== "all") {
        list = list.filter((app) => {
            return (app.status || "").toLowerCase() === selectedStatus;

        })

    }
    renderTable(list)
}

searchInput.addEventListener('input', function (e) {
    searchText = e.target.value.trim().toLowerCase();
    applyFilter()
})

filter.addEventListener('change', function (e) {
    selectedStatus = e.target.value;
    applyFilter()


})
openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
saveBtn.addEventListener('click', handleSave);

// Initial render
renderTable();
