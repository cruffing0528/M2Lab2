/*eslint-env browser*/
var $ = function (id) {
    "use strict";
    return document.getElementById(id);
};

// Employee array
let employees = [
    { id: "12345678", name: "Claire Ruffing", ext: "3545", email: "claire@gmail.com", department: "Administrative" },
    { id: "13453543", name: "Sally Smith", ext: "2434", email: "sally@gmail.com", department: "Engineering" },
    { id: "12334345", name: "Fred Franklin", ext: "2431", email: "fred@gmail.com", department: "Executive" },
    { id: "1235322", name: "John Smith", ext: "7375", email: "john@gmail.com", department: "Marketing" },
    { id: "1435423", name: "Jane Caruthers", ext: "3121", email: "jane@gmail.com", department: "Operations" }
];

// Initialize event listeners and display employees on page load
window.addEventListener("load", function () {
    "use strict";

    $("empForm").addEventListener("submit", function (event) {
        event.preventDefault();
        addEmployee();
    });
    
    // Display initial employees
    displayEmployees();
});

// Function to display employees in the table
function displayEmployees() {
    "use strict";
    var employeeTable = $("employee_table");
    var employeeCount = employees.length;
    
    // Update the header with employee count
    $("employee_header").innerHTML = `Showing ${employeeCount} Employees`;
    
    // Clear existing table content
    employeeTable.innerHTML = "";

    // Create table header
    var headerRow = employeeTable.insertRow();
    ["ID", "Name", "Extension", "Email", "Department", ""].forEach(headerText => {
        var th = document.createElement("th");
        th.textContent = headerText;
        headerRow.appendChild(th);
    });
    
    // Add employees to table
    employees.forEach((employee, index) => {
        var row = employeeTable.insertRow();
        Object.values(employee).forEach(text => {
            var cell = row.insertCell();
            cell.textContent = text;
        });
        
        // Add delete button cell
        const deleteCell = row.insertCell();
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteEmployee(index);
        deleteCell.appendChild(deleteButton);
    });
}

// Function to add a new employee
function addEmployee() {
    "use strict";
    var id = $("id").value;
    var name = $("name").value;
    var ext = $("ext").value;
    var email = $("email").value;
    var department = $("department").value;
    var msg = "Please review your entries and complete all required fields";
    var required = "<span>Required field</span>";
    var employeeCount = employees.length;
    var header = "";
    
    // Validate inputs
    if (id === "") {
        id = required;
        header = msg;
    }
    if (name === "") {
        name = required;
        header = msg;
    }
    if (ext === "") {
        ext = required;
        header = msg;
    }
    if (email === "") {
        email = required;
        header = msg;
    }
    if (department === "") {
        department = required;
        header = msg;
    }
        
    if (header === msg) {
        $("employee_header").innerHTML = header;
        return;
    } else {
        $("employee_header").innerHTML = `Showing ${employeeCount + 1} Employees`;
    }

    // Add new employee to the array
    employees.push({ id, name, ext, email, department });

    // Clear input fields
    $("id").value = "";
    $("name").value = "";
    $("ext").value = "";
    $("email").value = "";
    $("department").value = "";
    
    // Refresh display
    displayEmployees();
}

// Function to delete an employee
function deleteEmployee(index) {
    "use strict";
    employees.splice(index, 1);
    displayEmployees();
}