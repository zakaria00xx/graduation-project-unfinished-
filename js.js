// ===== STATE =====
let incomes = [];
let expenses = [];

// ===== SELECT ELEMENTS =====
const incomeDescInput = document.querySelectorAll(".input-group")[0].children[1];
const incomeAmountInput = document.querySelectorAll(".input-group")[0].children[2];
const incomeBtn = document.querySelector(".income-btn");

const expenseCategoryInput = document.querySelectorAll(".input-group")[1].children[1];
const expenseAmountInput = document.querySelectorAll(".input-group")[1].children[2];
const expenseBtn = document.querySelector(".expense-btn");

const incomeTable = document.querySelectorAll("table")[0];
const expenseTable = document.querySelectorAll("table")[1];

const totalIncomeEl = document.querySelector(".card.income p");
const totalExpenseEl = document.querySelector(".card.expense p");
const balanceEl = document.querySelector(".card.balance p");

let expensePieChart;
let incomeExpenseBarChart;

// ===== ADD INCOME =====
incomeBtn.addEventListener("click", () => {
  const desc = incomeDescInput.value.trim();
  const amount = Number(incomeAmountInput.value);

  if (!desc || amount <= 0) return;

  incomes.push({ desc, amount });
  incomeDescInput.value = "";
  incomeAmountInput.value = "";

  render();
});

// ===== ADD EXPENSE =====
expenseBtn.addEventListener("click", () => {
  const category = expenseCategoryInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (!category || amount <= 0) return;

  expenses.push({ category, amount });
  expenseCategoryInput.value = "";
  expenseAmountInput.value = "";

  render();
});

// ===== RENDER =====
function render() {
  incomeTable.innerHTML = `
    <tr>
      <th>Description</th>
      <th>Amount</th>
      <th>Action</th>
    </tr>
  `;

  expenseTable.innerHTML = `
    <tr>
      <th>Category</th>
      <th>Amount</th>
      <th>Action</th>
    </tr>
  `;

  incomes.forEach((item, index) => {
    incomeTable.innerHTML += `
      <tr>
        <td>${item.desc}</td>
        <td>$${item.amount}</td>
        <td><button class="edit" onclick="deleteIncome(${index})">Delete</button></td>
      </tr>
    `;
  });

  expenses.forEach((item, index) => {
    expenseTable.innerHTML += `
      <tr>
        <td>${item.category}</td>
        <td>$${item.amount}</td>
        <td><button class="edit" onclick="deleteExpense(${index})">Delete</button></td>
      </tr>
    `;
  });

  updateSummary();
  updateCharts();
}

// ===== DELETE =====
function deleteIncome(i) {
  incomes.splice(i, 1);
  render();
}

function deleteExpense(i) {
  expenses.splice(i, 1);
  render();
}

// ===== SUMMARY =====
function updateSummary() {
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = totalIncome - totalExpense;

  totalIncomeEl.textContent = `$${totalIncome}`;
  totalExpenseEl.textContent = `$${totalExpense}`;
  balanceEl.textContent = `$${balance}`;
}



// ===== CHARTS  OLDDDD CHARTS=====
// function updateCharts() {
//   const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
//   const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
//   const remaining = Math.max(totalIncome - totalExpense, 0);

//   const categoryMap = {};
//   expenses.forEach(e => {
//     categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
//   });

//   let labels = Object.keys(categoryMap);
//   let data = Object.values(categoryMap);
//   let colors = ["#ff6384", "#36a2eb", "#ffce56", "#4bc0c0", "#9966ff"];

//   if (totalIncome === 0) {
//     labels = ["No Budget"];
//     data = [100];
//     colors = ["#ccc"];
//   } else if (totalExpense === 0) {
//     labels = ["Remaining Budget"];
//     data = [100];
//     colors = ["#28a745"];
//   } else {
//     labels.push("Remaining Budget");
//     data.push(remaining);
//     colors.push("#28a745");
//   }

//   if (expensePieChart) expensePieChart.destroy();
//   expensePieChart = new Chart(expensePie, {
//    type: "doughnut",
//     data: {
//       labels,
//       datasets: [{ data, backgroundColor: colors }]
//     }
//   });

//   if (incomeExpenseBarChart) incomeExpenseBarChart.destroy();
//   incomeExpenseBarChart = new Chart(incomeExpenseBar, {
//     type: "bar",
//     data: {
//       labels: ["Income", "Expenses"],
//       datasets: [{ data: [totalIncome, totalExpense] }]
//     },
//     options: { scales: { y: { beginAtZero: true } } }
//   });
// }


// end Old charts


// ++++ NEW charts begin here


// ===== MODERNIZED CHARTS =====
function updateCharts() {
    const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
    const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
    const remaining = Math.max(totalIncome - totalExpense, 0);

    // Grouping expenses for the Pie Chart
    const categoryMap = {};
    expenses.forEach(e => {
        categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
    });

    let labels = Object.keys(categoryMap);
    let data = Object.values(categoryMap);
    
    // Professional Color Palette
    const palette = ["#4f7cff", "#ff5a5a", "#ffce56", "#3ccf91", "#9966ff", "#4bc0c0", "#ff9f40"];

    // Configuration for Expense Pie (Doughnut)
    if (expensePieChart) expensePieChart.destroy();
    
    // Handle empty state visually
    const pieData = (totalIncome === 0 && totalExpense === 0) 
        ? [1] : [...data, remaining];
    const pieLabels = (totalIncome === 0 && totalExpense === 0) 
        ? ["No Data"] : [...labels, "Remaining"];
    const pieColors = (totalIncome === 0 && totalExpense === 0) 
        ? ["#e2e8f0"] : [...palette.slice(0, labels.length), "#edfff6"];

    expensePieChart = new Chart(document.getElementById("expensePie"), {
        type: "doughnut",
        data: {
            labels: pieLabels,
            datasets: [{
                data: pieData,
                backgroundColor: pieColors,
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            cutout: '70%', // Makes it a thin, modern ring
            plugins: {
                legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } },
                tooltip: { backgroundColor: '#1e293b', padding: 12, cornerRadius: 8 }
            },
            animation: { animateScale: true, animateRotate: true }
        }
    });

    // Configuration for Income vs Expenses Bar
    if (incomeExpenseBarChart) incomeExpenseBarChart.destroy();
    
    incomeExpenseBarChart = new Chart(document.getElementById("incomeExpenseBar"), {
        type: "bar",
        data: {
            labels: ["Income", "Expenses"],
            datasets: [{
                label: 'Amount ($)',
                data: [totalIncome, totalExpense],
                backgroundColor: ["#4f7cff", "#ff5a5a"],
                borderRadius: 12, // Rounded bars
                borderSkipped: false,
                barThickness: 40
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#1e293b' }
            },
            scales: {
                y: { 
                    beginAtZero: true,
                    grid: { display: false },
                    ticks: { color: '#94a3b8' }
                },
                x: { 
                    grid: { display: false },
                    ticks: { color: '#64748b', font: { weight: '600' } }
                }
            }
        }
    });
}


// +++++++++++END OF NEW CHARTS++++++++



// slider logic
// Select elements
const slider = document.querySelector('.slider');
const leftBtn = document.querySelector('.arrow.left');
const rightBtn = document.querySelector('.arrow.right');

// Card width + gap
const cardWidth = 300; // width of each card
const gap = 100;       // horizontal gap between cards
const scrollAmount = cardWidth + gap;

// Current scroll position
let scrollPosition = 0;

// Right arrow click
rightBtn.addEventListener('click', () => {
  // Max scroll is slider.scrollWidth - visible width
  const maxScroll = slider.scrollWidth - slider.clientWidth;
  
  scrollPosition += scrollAmount;
  
  if (scrollPosition > maxScroll) {
    scrollPosition = maxScroll; // stop at the end
  }

  slider.scrollTo({
    left: scrollPosition,
    behavior: 'smooth'
  });
});

// Left arrow click
leftBtn.addEventListener('click', () => {
  scrollPosition -= scrollAmount;
  
  if (scrollPosition < 0) {
    scrollPosition = 0; // stop at start
  }

  slider.scrollTo({
    left: scrollPosition,
    behavior: 'smooth'
  });
});





