const expenseForm = document.getElementById('expenseForm');
const expenseList = document.getElementById('expenseList');

let expenses = []; // Store expenses temporarily

// Render expenses
function renderExpenses() {
    expenseList.innerHTML = '';
    expenses.forEach((expense, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${expense.name}</td>
            <td>${expense.amount}</td>
            <td>
                <button class="btn btn-sm btn-warning me-2" onclick="editExpense(${index})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteExpense(${index})">Delete</button>
            </td>
        `;
        expenseList.appendChild(tr);
    });
}

// Add or Update Expense
expenseForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('expenseName').value;
    const amount = document.getElementById('expenseAmount').value;

    const editIndex = expenseForm.dataset.editIndex;

    if(editIndex !== undefined) {
        // Update existing expense
        expenses[editIndex] = {name, amount};
        delete expenseForm.dataset.editIndex;
    } else {
        // Add new expense
        expenses.push({name, amount});
    }

    expenseForm.reset();
    renderExpenses();
    localStorage.setItem('expenses', JSON.stringify(expenses));
});

// Delete Expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Edit Expense
function editExpense(index) {
    const expense = expenses[index];
    document.getElementById('expenseName').value = expense.name;
    document.getElementById('expenseAmount').value = expense.amount;
    expenseForm.dataset.editIndex = index; // mark for update
}

// Load from local storage (optional for later)
if(localStorage.getItem('expenses')){
    expenses = JSON.parse(localStorage.getItem('expenses'));
    renderExpenses();
}
