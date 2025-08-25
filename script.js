"use strict";
const TransName = document.querySelector(".transaction-name");
const TransDate = document.querySelector(".transaction-date");
const TransAmount = document.querySelector(".transaction-amount");
const TransList = document.querySelector(".transactions-list");
const TransItem = document.querySelector(".transaction-item");
const TransIncome = document.querySelector(".income");
const TransExpense = document.querySelector(".expense");
const TransTotalBalance = document.querySelector(".total--balance--amount");
const TransTotalIncome = document.querySelector(".total--income--amount");
const TransTotalExpense = document.querySelector(".total--expense--amount");
const incomeList = document.querySelector(".income--list");
const expenseList = document.querySelector(".expense--list");
const incomeCharts = document.querySelector(".income--charts");
const expenseCharts = document.querySelector(".expense--charts");
const button = document.querySelector(".custom-btn");

const IncomeChart = document.querySelector(".chart-container");
const expensesChart = document.querySelector(".chart-container-expense");
const incomeMonthlyChart = document.querySelector(".income--monthly");
const expenseMonthlyChart = document.querySelector(".expense--monthly");

const formContainer = document.querySelector(".form-container");
const input = document.querySelectorAll('.input')
const login = document.querySelector(".form-btn");
const passwordInput = document.querySelector(".input[type='password']");
const emailInput = document.querySelector(".input[type='email']");
const dashboard = document.querySelector(".dashboard");
const MainContent = document.querySelectorAll(".main-content");
const [...mainContent] = MainContent;
console.log(mainContent);

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");
const btnsOpenModal = document.querySelector(".btn-1");
const submit = document.querySelector(".btn-2");

const source = document.querySelector(".source");
const amount = document.querySelector(".amount");
const date = document.querySelector(".date");

// Expense modal elements
const modalExpense = document.querySelector(".modal--expense");
const overlayExpense = document.querySelector(".overlay--expense");
const btnCloseModalExpense = document.querySelector(
  ".btn--close-modal--expense"
);
const btnsOpenModalExpense = document.querySelector(".btn-3");
const submitExpense = document.querySelector(".btn-4");

const sourceExpense = document.querySelector(".source--expense");
const amountExpense = document.querySelector(".amount--expense");
const dateExpense = document.querySelector(".date--expense");

// User
const username = document.querySelector(".username");
const userIcon = document.querySelector(".user-icon");

// Setting all transactions to zero
TransTotalBalance.textContent = "₦0";
TransTotalIncome.textContent = "₦0";
TransTotalExpense.textContent = "₦0";



class userManager {
  constructor() {
    this.users = [];
  }

  addUser(user) {
    this.users.push(user);
    return this.users;
  }

  getUserByEmail(email) {
    return this.users.find((user) => user.email === email);
  }
}
const userManagement = new userManager();

class User {
  #movement = []; // Initialize movement array
  constructor(name, pin, emailInput) {
    this.name = name;
    this.username;
    this.email = emailInput;
    this.pin = pin;
    this._movement = [];
    this._source = [];
    this._date = [];
  }
  createUsername() {
    this.username = this.name
      .toUpperCase()
      .split(" ")
      .map((acct) => acct[0])
      .join("");
    return this.username;
  }
  loginIN(emailInput, passwordInput) {
    if (emailInput === this.email && passwordInput === this.pin) {
      console.log(dashboard, mainContent, formContainer);
      // Hide login form
      formContainer.classList.add("hidden");

      // Show dashboard
      dashboard.classList.remove("hidden");

      // Show the first main content section (dashboard)
      document.querySelector(".main-content--1").classList.remove("hidden");

      // Update user info
      username.textContent = this.createUsername();
      userIcon.textContent = this.username[0];

      // Update balance displays
      TransTotalBalance.textContent = `₦${this.getTotalBalance()}`;
      TransTotalIncome.textContent = `₦${this.getTotalIncome()}`;
      TransTotalExpense.textContent = `₦${this.getTotalExpense()}`;

      return true;
    } else {
      alert("Incorrect PIN. Please try again.");
      return false;
    } 
  }
  logOut(){
    formContainer.classList.remove("hidden");

      // Show dashboard
    dashboard.classList.add("hidden");

      // Show the first main content section (dashboard)
    document.querySelector(".main-content--1").classList.add("hidden");

    // Clear transaction lists and charts
    expenseList.innerHTML = "";
    incomeList.innerHTML = "";
    TransList.innerHTML = "";
    incomeCharts.classList.add("hidden");
    expenseCharts.classList.add("hidden");
    IncomeChart.classList.add("hidden");
    expensesChart.classList.add("hidden");
    incomeMonthlyChart.classList.add("hidden");
    expenseMonthlyChart.classList.add("hidden");
    currentUser = null; // Clear current user
  }
  getTotalBalance() {
    return this.#movement.reduce((acc, mov) => acc + mov, 0);
  }
  getTotalIncome() {
    return this.#movement
      .filter((mov) => mov > 0)
      .reduce((acc, mov) => acc + mov, 0);
  }
  getTotalExpense() {
    return this.#movement
      .filter((mov) => mov < 0)
      .reduce((acc, mov) => acc + mov, 0);
  }
  displayMovements() {
    // Avoid duplicate movement display by clearing lists first
    TransList.innerHTML = "";
    incomeList.innerHTML = "";
    expenseList.innerHTML = "";

    // Use a Set to track unique transactions by a composite key
    // const seen = new Set(...this._movement);
    // const move = [...seen];

    this._movement.forEach((mov, i) => {
      // Create a unique key for each transaction (amount+source+date)
      // const key = `${mov}_${this._source[i]}_${this._date[i]}`;
      // if (seen.has(key)) return; // Skip if already displayed
      // seen.add(key);

      if (mov >= 0) {
        TransList.insertAdjacentHTML(
          "afterbegin",
          `<div class="transaction-item income">
            <div class="transaction-details">
            <h4 class="transaction-name">${this._source[i]}</h4>
            <span class="transaction-date">${this._date[i]}</span>
            </div>
            <span class="transaction-amount">+₦${mov}</span>
            </div>`
        );
        incomeList.insertAdjacentHTML(
          "afterbegin",
          `<div class="transaction-item income">
            <div class="transaction-details">
            <h4 class="transaction-name">${this._source[i]}</h4>
            <span class="transaction-date">${this._date[i]}</span>
            </div>
            <span class="transaction-amount">+₦${mov}</span>
            </div>`
        );
      } else if (mov < 0) {
        TransList.insertAdjacentHTML(
          "afterbegin",
          `<div class="transaction-item expense">
                      <div class="transaction-details">
                          <h4 class="transaction-name">${this._source[i]}</h4>
                          <span class="transaction-date">${this._date[i]}</span>
                      </div>
                      <span class="transaction-amount">-₦${mov}</span>
                  </div>`
        );
        expenseList.insertAdjacentHTML(
          "afterbegin",
          `<div class="transaction-item expense">
                      <div class="transaction-details">
                          <h4 class="transaction-name">${this._source[i]}</h4>
                          <span class="transaction-date">${this._date[i]}</span>
                      </div>
                      <span class="transaction-amount">-₦${mov}</span>
                  </div>`
        );
      }
    });
  }
  deposit(amount, source, date) {
    if (amount > 0) {
      this.#movement.push(amount);
      this.setMovements(amount, source, date);
      TransTotalBalance.textContent = `₦${this.getTotalBalance()}`;
      TransTotalIncome.textContent = `₦${this.getTotalIncome()}`;
      this.displayMovements();
    }
  }
  withdraw(amount, source, date) {
    if (amount < 0 && this.getTotalBalance() >= amount) {
      this.#movement.push(amount);
      console.log(amount, source, date);
      this.setMovements(amount, source, date);
      TransTotalBalance.textContent = `₦${this.getTotalBalance()}`;
      TransTotalExpense.textContent = `₦${this.getTotalExpense()}`;
      this.displayMovements();
    }
  }
  setMovements(amount, source, date) {
    this._movement.push(amount);
    this._source.push(source);
    this._date.push(date);
  }
  // Public getter to access movement data
  getMovements() {
    return [...this.#movement]; // Return a copy to prevent direct modification
  }
}

// Creating users and adding them to the userManager
const user1 = userManagement.addUser(
  new User("Alice Rock", 1234, "alicerock@gmail.com")
);
const user2 = userManagement.addUser(
  new User("bob smith", 5678, "bobsmith@gmail.com")
);
const user3 = new User("james bond", 1234, "jamesbond@gmail.com");
userManagement.addUser(user3);

//Implementing Login
let currentUser;

login.addEventListener("click", function (e) {
  e.preventDefault();
  const email = emailInput.value;
  const pin = Number(passwordInput.value);

  const user = userManagement.getUserByEmail(email);

  if (user) {
    if (user.loginIN(email, pin)) {
      console.log("Login successful!");
      // You might want to store the current user in a variable
      currentUser = user;
    } else {
      alert("Incorrect PIN. Please try again.");
    }
  } else {
    alert("User not found. Please check your email.");
  }
});

// Initialize navigation
function initializeNavigation() {
  // Hide all main content sections initially
  // mainContent.forEach(el => {
    //   el.classList.add('hidden');
    // });
    // // Show dashboard by default
    // document.querySelector('.main-content--1').classList.remove('hidden');
    // Set dashboard as active
    // list.forEach(el => {
      //   el.classList.remove('active');
      // });
      // document.querySelector('[data-num="1"]').classList.add('active');
    }
    
    // Initialize navigation on page load
    document.addEventListener("DOMContentLoaded", function () {
      // Initially hide dashboard and main content
      dashboard.classList.add("hidden");
      mainContent.forEach((el) => {
    el.classList.add("hidden");
  });
  expenseList.innerHTML = "";
  incomeList.innerHTML = "";
  TransList.innerHTML = "";
  list.forEach((el) => {
    el.classList.remove("active");
  });
  document.querySelector('[data-num="1"]').classList.add("active");

  IncomeChart.classList.add("hidden");
  expensesChart.classList.add("hidden");
  incomeMonthlyChart.classList.add("hidden");
  expenseMonthlyChart.classList.add("hidden");
});

const nav = document.querySelector(".nav-menu");
let [...list] = nav.children;
nav.addEventListener("click", function (e) {
  const clicked = e.target;
  console.log(clicked);

  // Only proceed if clicking on a list item
  if (!clicked.classList.contains("list")) return;

  // Handle logout
  if (clicked.dataset.num === "4") {
    // Logout functionality
    currentUser.logOut();

    // Clear form fields for new inputs after logout
    emailInput.value = "";
    passwordInput.value = "";
    amount.value = "";
    source.value = "";
    date.value = "";
    amountExpense.value = "";
    sourceExpense.value = "";
    dateExpense.value = "";

    return;
  }

  // Remove active class from all items
  list.forEach((el) => {
    el.classList.remove("active");
  });

  // Add active class to clicked item
  clicked.classList.add("active");

  // Hide all main content sections
  mainContent.forEach((el) => {
    el.classList.add("hidden");
  });

  // Show the corresponding content section
  const targetSection = document.querySelector(
    `.main-content--${clicked.dataset.num}`
  );
  if (targetSection) {
    targetSection.classList.remove("hidden");
  }
});

// Implementing modal
const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.addEventListener("click", openModal);

btnCloseModal.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// Getting data
submit.addEventListener("click", function () {
  const depositSource = source.value;
  const depositAmount = Number(amount.value);
  const depositDate = date.value;
  if (depositSource && depositAmount && depositAmount > 0 && depositDate) {
    currentUser.deposit(depositAmount, depositSource, depositDate);
    amount.value = ""; // Clear the input after deposit
    source.value = "";
    date.value = "";
    closeModal();
    IncomeChart.classList.remove("hidden");
    incomeMonthlyChart.classList.remove("hidden");
    incomeCharts.classList.add("hidden");

    // Get the canvas element
    const ctx = document.getElementById("myBarChart").getContext("2d");
    const incomeCtx = document
      .getElementById("myBarChartMonth")
      .getContext("2d");

    // Create the bar chart
    // Helper: Group income transactions by month/year
    function getMonthlyIncomeData(user) {
      const monthly = {};
      user._movement.forEach((amt, i) => {
        if (amt > 0) {
          const date = new Date(user._date[i]);
          const year = date.getFullYear();
          const month = date.toLocaleString("default", { month: "long" });
          const key = `${month} ${year}`;
          monthly[key] = (monthly[key] || 0) + amt;
        }
      });
      return monthly;
    }

    // Helper: Group income transactions by day for selected month/year
    function getDailyIncomeData(user, selectedMonthYear) {
      const daily = {};
      user._movement.forEach((amt, i) => {
        if (amt > 0) {
          const date = new Date(user._date[i]);
          const year = date.getFullYear();
          const month = date.toLocaleString("default", { month: "long" });
          const key = `${month} ${year}`;
          if (key === selectedMonthYear) {
            const day = date.getDate();
            daily[day] = (daily[day] || 0) + amt;
          }
        }
      });
      return daily;
    }

    // Chart 1: Monthly income for each year
    const monthlyIncome = getMonthlyIncomeData(currentUser);
    const monthlyLabels = Object.keys(monthlyIncome);
    const monthlyData = Object.values(monthlyIncome);

    // Remove previous chart instances if they exist to avoid duplicates
    if (window.overviewChartInstance) {
      window.overviewChartInstance.destroy();
    }
    if (window.monthChartInstance) {
      window.monthChartInstance.destroy();
    }
    
    // Chart 1: Monthly income for each year (show all inputs)
    window.overviewChartInstance = new Chart(ctx, {
      type: "bar",
      data: {
        labels: monthlyLabels,
        datasets: [
          {
            label: "Monthly Income",
            data: monthlyData,
            backgroundColor: "rgba(54, 162, 235, 0.5)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
    
    // Chart 2: Daily income for selected month/year (show all inputs for latest month)
    const selectedMonthYear = monthlyLabels[monthlyLabels.length - 1] || "";
    const dailyIncome = getDailyIncomeData(currentUser, selectedMonthYear);
    const dailyLabels = Object.keys(dailyIncome).map((day) => `Day ${day}`);
    const dailyData = Object.values(dailyIncome);
    
    window.monthChartInstance = new Chart(incomeCtx, {
      type: "bar",
      data: {
        labels: dailyLabels,
        datasets: [
          {
            label: `Daily Income (${selectedMonthYear})`,
            data: dailyData,
            backgroundColor: "rgba(255, 206, 86, 0.5)",
            borderColor: "rgba(255, 206, 86, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  } else if (!depositAmount) {
    alert("Please enter valid amount");
  } else if (!depositSource) {
    alert("enter valid income source");
  } else if (!depositDate) {
    alert("enter valid transaction date");
  } else {
    alert("please fill all fields");
  }
});

// Expense modal functionality
const openModalExpense = function () {
  modalExpense.classList.remove("hidden");
  overlayExpense.classList.remove("hidden");
};
const closeModalExpense = function () {
  modalExpense.classList.add("hidden");
  overlayExpense.classList.add("hidden");
};

// Event listeners for expense modal
btnsOpenModalExpense.addEventListener("click", openModalExpense);
btnCloseModalExpense.addEventListener("click", closeModalExpense);

submitExpense.addEventListener("click", function () {
  const expenseSource = sourceExpense.value;
  const expenseAmount = Number(amountExpense.value);
  const expenseDate = dateExpense.value;
  if (expenseAmount && expenseAmount > 0 && expenseSource && expenseDate) {
    currentUser.withdraw(-expenseAmount, expenseSource, expenseDate);
    amountExpense.value = "";
    sourceExpense.value = "";
    dateExpense.value = "";
    closeModalExpense();
    expensesChart.classList.remove("hidden");
    expenseMonthlyChart.classList.remove("hidden");
    expenseCharts.classList.add("hidden");
  } else if (!expenseAmount) {
    alert("Please enter valid amount");
  } else if (!expenseSource) {
    alert("enter valid income source");
  } else if (!expenseDate) {
    alert("enter valid transaction date");
  } else {
    alert("please fill all fields");
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modalExpense.classList.contains("hidden")) {
    closeModalExpense();
  }
});

// Expense Chart
const expenseCtx = document
  .getElementById("myBarChartExpense")
  .getContext("2d");
const expenseListChart = document
  .getElementById("myBarChartExpenseList")
  .getContext("2d");
const expenseChart = new Chart(expenseCtx, {
  type: "bar",
  data: {
    labels: ["January", "February", "March", "April", "May", "June"],
    datasets: [
      {
        label: "",
        data: [65, 59, 80, 81, 56, 55],
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 159, 64, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", function() {
    navMenu.classList.toggle("hidden");
    hamburger.classList.toggle("active"); // Add active class for animation
});

// Close the nav menu when a link is clicked
navMenu.addEventListener("click", function(event) {
    if (event.target.tagName === 'A') {
        navMenu.classList.add("hidden");
        hamburger.classList.remove("active"); // Remove active class
    }
});


// Chart Management System
const chartManager = {
  instances: {},
  
  // Register a chart instance
  register(chartId, instance) {
    this.instances[chartId] = instance;
  },
  
  // Destroy a chart instance
  destroy(chartId) {
    if (this.instances[chartId]) {
      this.instances[chartId].destroy();
      delete this.instances[chartId];
    }
  },
  
  // Destroy all chart instances
  destroyAll() {
    Object.keys(this.instances).forEach(chartId => {
      this.destroy(chartId);
    });
  }
};

// Data Processing Utilities
const dataProcessor = {
  // Group transactions by month/year
  getMonthlyData(user, type = 'income') {
    const monthly = {};
    user._movement.forEach((amt, i) => {
      const isIncome = amt > 0;
      const matchesType = (type === 'income' && isIncome) || (type === 'expense' && !isIncome);
      
      if (matchesType) {
        const date = new Date(user._date[i]);
        const year = date.getFullYear();
        const month = date.toLocaleString("default", { month: "long" });
        const key = `${month} ${year}`;
        monthly[key] = (monthly[key] || 0) + Math.abs(amt);
      }
    });
    return monthly;
  },

  // Group transactions by day for selected month/year
  getDailyData(user, selectedMonthYear, type = 'income') {
    const daily = {};
    user._movement.forEach((amt, i) => {
      const isIncome = amt > 0;
      const matchesType = (type === 'income' && isIncome) || (type === 'expense' && !isIncome);
      
      if (matchesType) {
        const date = new Date(user._date[i]);
        const year = date.getFullYear();
        const month = date.toLocaleString("default", { month: "long" });
        const key = `${month} ${year}`;
        
        if (key === selectedMonthYear) {
          const day = date.getDate();
          daily[day] = (daily[day] || 0) + Math.abs(amt);
        }
      }
    });
    return daily;
  },

  // Get all available month/year combinations
  getAvailableMonths(user, type = 'income') {
    const months = new Set();
    user._movement.forEach((amt, i) => {
      const isIncome = amt > 0;
      const matchesType = (type === 'income' && isIncome) || (type === 'expense' && !isIncome);
      
      if (matchesType) {
        const date = new Date(user._date[i]);
        const year = date.getFullYear();
        const month = date.toLocaleString("default", { month: "long" });
        months.add(`${month} ${year}`);
      }
    });
    return Array.from(months);
  }
};

// Chart Creation Functions
const chartCreator = {
  // Create income overview chart (monthly)
  createIncomeOverviewChart(user) {
    const ctx = document.getElementById("myBarChart").getContext("2d");
    chartManager.destroy("incomeOverview");
    
    const monthlyIncome = dataProcessor.getMonthlyData(user, 'income');
    const monthlyLabels = Object.keys(monthlyIncome);
    const monthlyData = Object.values(monthlyIncome);
    
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: monthlyLabels,
        datasets: [
          {
            label: "Monthly Income",
            data: monthlyData,
            backgroundColor: "rgba(54, 162, 235, 0.5)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Monthly Income Overview'
          }
        },
        scales: {
          y: { 
            beginAtZero: true,
            title: {
              display: true,
              text: 'Amount (₦)'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Month/Year'
            }
          }
        },
      },
    });
    
    chartManager.register("incomeOverview", chart);
    return chart;
  },

  // Create income daily chart for selected month
  createIncomeDailyChart(user, selectedMonthYear) {
    const ctx = document.getElementById("myBarChartMonth").getContext("2d");
    chartManager.destroy("incomeDaily");
    
    const dailyIncome = dataProcessor.getDailyData(user, selectedMonthYear, 'income');
    const dailyLabels = Object.keys(dailyIncome).map(day => `Day ${day}`);
    const dailyData = Object.values(dailyIncome);
    
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: dailyLabels,
        datasets: [
          {
            label: `Daily Income (${selectedMonthYear})`,
            data: dailyData,
            backgroundColor: "rgba(255, 206, 86, 0.5)",
            borderColor: "rgba(255, 206, 86, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: `Daily Income - ${selectedMonthYear}`
          }
        },
        scales: {
          y: { 
            beginAtZero: true,
            title: {
              display: true,
              text: 'Amount (₦)'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Day of Month'
            }
          }
        },
      },
    });
    
    chartManager.register("incomeDaily", chart);
    return chart;
  },

  // Create expense overview chart (monthly)
  createExpenseOverviewChart(user) {
    const ctx = document.getElementById("myBarChartExpense").getContext("2d");
    chartManager.destroy("expenseOverview");
    
    const monthlyExpense = dataProcessor.getMonthlyData(user, 'expense');
    const monthlyLabels = Object.keys(monthlyExpense);
    const monthlyData = Object.values(monthlyExpense);
    
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: monthlyLabels,
        datasets: [
          {
            label: "Monthly Expenses",
            data: monthlyData,
            backgroundColor: "rgba(255, 99, 132, 0.5)",
            borderColor: "rgba(255, 99, 132, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Monthly Expenses Overview'
          }
        },
        scales: {
          y: { 
            beginAtZero: true,
            title: {
              display: true,
              text: 'Amount (₦)'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Month/Year'
            }
          }
        },
      },
    });
    
    chartManager.register("expenseOverview", chart);
    return chart;
  },

  // Create expense daily chart for selected month
  createExpenseDailyChart(user, selectedMonthYear) {
    const ctx = document.getElementById("myBarChartExpenseList").getContext("2d");
    chartManager.destroy("expenseDaily");
    
    const dailyExpense = dataProcessor.getDailyData(user, selectedMonthYear, 'expense');
    const dailyLabels = Object.keys(dailyExpense).map(day => `Day ${day}`);
    const dailyData = Object.values(dailyExpense);
    
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: dailyLabels,
        datasets: [
          {
            label: `Daily Expenses (${selectedMonthYear})`,
            data: dailyData,
            backgroundColor: "rgba(255, 159, 64, 0.5)",
            borderColor: "rgba(255, 159, 64, 1)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: `Daily Expenses - ${selectedMonthYear}`
          }
        },
        scales: {
          y: { 
            beginAtZero: true,
            title: {
              display: true,
              text: 'Amount (₦)'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Day of Month'
            }
          }
        },
      },
    });
    
    chartManager.register("expenseDaily", chart);
    return chart;
  }
};

// Unified Update Functions
const chartUpdater = {
  // Update all income charts
  updateIncomeCharts(user) {
    if (!user || !user._movement || user._movement.length === 0) return;
    
    const availableMonths = dataProcessor.getAvailableMonths(user, 'income');
    if (availableMonths.length > 0) {
      const latestMonth = availableMonths[availableMonths.length - 1];
      chartCreator.createIncomeOverviewChart(user);
      chartCreator.createIncomeDailyChart(user, latestMonth);
      
      IncomeChart.classList.remove("hidden");
      incomeMonthlyChart.classList.remove("hidden");
      incomeCharts.classList.add("hidden");
    }
  },

  // Update all expense charts
  updateExpenseCharts(user) {
    if (!user || !user._movement || user._movement.length === 0) return;
    
    const availableMonths = dataProcessor.getAvailableMonths(user, 'expense');
    if (availableMonths.length > 0) {
      const latestMonth = availableMonths[availableMonths.length - 1];
      chartCreator.createExpenseOverviewChart(user);
      chartCreator.createExpenseDailyChart(user, latestMonth);
      
      expensesChart.classList.remove("hidden");
      expenseMonthlyChart.classList.remove("hidden");
      expenseCharts.classList.add("hidden");
    }
  },

  // Update all charts (both income and expense)
  updateAllCharts(user) {
    this.updateIncomeCharts(user);
    this.updateExpenseCharts(user);
  }
};

