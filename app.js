// Dashboard Data
const dashboardData = {
  kpi: {
    deliveryPartners: 19,
    weeklySales: 841812,
    netProfit: 83780,
    profitMargin: 10.0,
    totalEmployees: 32,
    deliveryBags: 41,
    weeklyOrders: 3699
  },
  hourlyOrders: {
    hours: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'],
    orders: [41, 49, 40, 35, 37, 42, 46, 55, 60, 34, 61, 55, 48]
  },
  dailySales: {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    sales: [141250, 0, 148250, 141250, 137750, 146000, 127500],
    offers: ['None', 'CLOSED', 'Free Drink', 'None', '25% Off', 'Free Bread', '25% Off'],
    orders: [565, 0, 593, 565, 649, 649, 678]
  },
  costBreakdown: {
    categories: ['Food Cost', 'Delivery', 'Platform', 'Employee', 'Other'],
    percentages: [30, 19, 9, 15, 27],
    amounts: [277575, 175932, 83469, 140762, 90246]
  },
  employees: {
    roles: ['Delivery Partners', 'Cooks', 'Packers', 'Manager'],
    counts: [19, 9, 3, 1]
  },
  shifts: {
    shiftA: 16,
    shiftB: 19
  },
  offersPerformance: {
    offers: ['Wed Free Drink', 'Fri 25% Off', 'Sat Free Bread', 'Sun 25% Off'],
    orders: [593, 649, 649, 678],
    sales: [148250, 137750, 146000, 127500]
  },
  freebies: {
    coldDrinks: 593,
    garlicBreads: 649,
    coldDrinkCost: 11860,
    garlicBreadCost: 22715
  }
};

// Chart Instances
let charts = {};

// Initialize Dashboard
function initDashboard() {
  setupNavigation();
  createCharts();
}

// Navigation
function setupNavigation() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const pages = document.querySelectorAll('.page-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetPage = button.getAttribute('data-page');

      // Update active states
      tabButtons.forEach(btn => btn.classList.remove('active'));
      pages.forEach(page => page.classList.remove('active'));

      button.classList.add('active');
      document.getElementById(targetPage).classList.add('active');
    });
  });
}

// Create All Charts
function createCharts() {
  createHourlyOrderChart();
  createDailySalesChart();
  createCostBreakdownChart();
  createEmployeeChart();
  createDemandPatternChart();
  createOfferPerformanceChart();
  createSalesProfitChart();
}

// Chart 1: Hourly Order Volume
function createHourlyOrderChart() {
  const ctx = document.getElementById('hourlyOrderChart').getContext('2d');
  
  // Create colors array with peak hour highlighted
  const colors = dashboardData.hourlyOrders.orders.map((value, index) => {
    return value === 61 ? '#E81123' : '#0078D4';
  });

  charts.hourlyOrder = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.hourlyOrders.hours,
      datasets: [{
        label: 'Orders',
        data: dashboardData.hourlyOrders.orders,
        borderColor: '#0078D4',
        backgroundColor: 'rgba(0, 120, 212, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: colors,
        pointBorderColor: colors,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          titleFont: { size: 14, weight: 'bold' },
          bodyFont: { size: 13 },
          callbacks: {
            label: function(context) {
              return `Orders: ${context.parsed.y}`;
            },
            afterLabel: function(context) {
              if (context.parsed.y === 61) {
                return '🔥 Peak Hour!';
              }
              return '';
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            font: { size: 12 }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 11 }
          }
        }
      }
    }
  });
}

// Chart 2: Daily Sales by Day
function createDailySalesChart() {
  const ctx = document.getElementById('dailySalesChart').getContext('2d');
  
  const colors = dashboardData.dailySales.offers.map(offer => {
    if (offer === 'CLOSED') return '#CCCCCC';
    if (offer === 'None') return '#0078D4';
    return '#107C10';
  });

  charts.dailySales = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dashboardData.dailySales.days,
      datasets: [{
        label: 'Sales',
        data: dashboardData.dailySales.sales,
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 0,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            title: function(context) {
              const index = context[0].dataIndex;
              return dashboardData.dailySales.days[index];
            },
            label: function(context) {
              return `Sales: ₹${context.parsed.y.toLocaleString()}`;
            },
            afterLabel: function(context) {
              const index = context.dataIndex;
              const offer = dashboardData.dailySales.offers[index];
              const orders = dashboardData.dailySales.orders[index];
              return [
                `Orders: ${orders}`,
                `Offer: ${offer}`
              ];
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000) + 'K';
            },
            font: { size: 12 }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    }
  });
}

// Chart 3: Cost Breakdown (Donut)
function createCostBreakdownChart() {
  const ctx = document.getElementById('costBreakdownChart').getContext('2d');
  
  charts.costBreakdown = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: dashboardData.costBreakdown.categories,
      datasets: [{
        data: dashboardData.costBreakdown.percentages,
        backgroundColor: [
          '#0078D4',
          '#107C10',
          '#F7630C',
          '#8661C5',
          '#FFB900'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 15,
            font: { size: 12 },
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            label: function(context) {
              const index = context.dataIndex;
              const percentage = context.parsed;
              const amount = dashboardData.costBreakdown.amounts[index];
              return [
                `${context.label}: ${percentage}%`,
                `Amount: ₹${amount.toLocaleString()}`
              ];
            }
          }
        }
      }
    }
  });
}

// Chart 4: Employee Breakdown (Horizontal Bar)
function createEmployeeChart() {
  const ctx = document.getElementById('employeeChart').getContext('2d');
  
  charts.employee = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dashboardData.employees.roles,
      datasets: [{
        label: 'Count',
        data: dashboardData.employees.counts,
        backgroundColor: ['#0078D4', '#107C10', '#F7630C', '#8661C5'],
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            label: function(context) {
              return `Count: ${context.parsed.x}`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            stepSize: 5,
            font: { size: 12 }
          }
        },
        y: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    }
  });
}

// Chart 5: Demand Pattern (Area Chart)
function createDemandPatternChart() {
  const ctx = document.getElementById('demandPatternChart').getContext('2d');
  
  // Generate demand pattern based on hourly orders
  const demandData = dashboardData.hourlyOrders.orders.map(orders => Math.ceil(orders / 3.2));
  
  charts.demandPattern = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dashboardData.hourlyOrders.hours,
      datasets: [{
        label: 'Partners Needed',
        data: demandData,
        borderColor: '#0078D4',
        backgroundColor: 'rgba(0, 120, 212, 0.2)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: { size: 13 },
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            label: function(context) {
              return `Partners Needed: ${context.parsed.y}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            stepSize: 5,
            font: { size: 12 }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 11 }
          }
        }
      }
    }
  });
}

// Chart 6: Offer Performance (Grouped Bar)
function createOfferPerformanceChart() {
  const ctx = document.getElementById('offerPerformanceChart').getContext('2d');
  
  charts.offerPerformance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dashboardData.offersPerformance.offers,
      datasets: [
        {
          label: 'Orders',
          data: dashboardData.offersPerformance.orders,
          backgroundColor: '#0078D4',
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'Sales (₹)',
          data: dashboardData.offersPerformance.sales,
          backgroundColor: '#107C10',
          borderRadius: 6,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { size: 13 },
            padding: 15,
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            label: function(context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              if (context.parsed.y !== null) {
                if (context.datasetIndex === 1) {
                  label += '₹' + context.parsed.y.toLocaleString();
                } else {
                  label += context.parsed.y;
                }
              }
              return label;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          beginAtZero: true,
          title: {
            display: true,
            text: 'Orders',
            font: { size: 12, weight: 'bold' }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          beginAtZero: true,
          title: {
            display: true,
            text: 'Sales (₹)',
            font: { size: 12, weight: 'bold' }
          },
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000) + 'K';
            }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 11 }
          }
        }
      }
    }
  });
}

// Chart 7: Sales & Profit Analysis
function createSalesProfitChart() {
  const ctx = document.getElementById('salesProfitChart').getContext('2d');
  
  // Calculate daily profit (10% of sales for simplicity)
  const dailyProfit = dashboardData.dailySales.sales.map(sale => sale * 0.1);
  
  charts.salesProfit = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dashboardData.dailySales.days,
      datasets: [
        {
          label: 'Sales',
          data: dashboardData.dailySales.sales,
          backgroundColor: 'rgba(0, 120, 212, 0.6)',
          borderColor: '#0078D4',
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'Profit',
          data: dailyProfit,
          type: 'line',
          borderColor: '#107C10',
          backgroundColor: 'rgba(16, 124, 16, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { size: 13 },
            padding: 15,
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          callbacks: {
            label: function(context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ₹';
              }
              if (context.parsed.y !== null) {
                label += context.parsed.y.toLocaleString();
              }
              return label;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          beginAtZero: true,
          title: {
            display: true,
            text: 'Sales (₹)',
            font: { size: 12, weight: 'bold' }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000) + 'K';
            }
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          beginAtZero: true,
          title: {
            display: true,
            text: 'Profit (₹)',
            font: { size: 12, weight: 'bold' }
          },
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000) + 'K';
            }
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { size: 12 }
          }
        }
      }
    }
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);