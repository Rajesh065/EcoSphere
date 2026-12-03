/**
 * EcoSphere Charts Utility
 * Reusable chart configurations and helpers
 */

const ChartDefaults = {
  colors: {
    primary: '#10b981',
    primaryLight: 'rgba(16,185,129,0.15)',
    accent: '#06b6d4',
    accentLight: 'rgba(6,182,212,0.15)',
    gray: '#9ca3af',
    red: '#ef4444',
    amber: '#f59e0b',
    purple: '#8b5cf6'
  },

  commonOptions: {
    responsive: true,
    animation: { duration: 650 },
    interaction: { mode: 'index', intersect: false },
    maintainAspectRatio: false,
    resizeDelay: 150,
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          padding: 16,
          font: { family: 'Inter', size: 12 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(17,24,39,0.9)',
        titleFont: { family: 'Inter', size: 13 },
        bodyFont: { family: 'Inter', size: 12 },
        padding: 12,
        cornerRadius: 8
      }
    }
  }
};

function createLineChart(canvasId, labels, datasets, options = {}) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  return new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      ...ChartDefaults.commonOptions,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { font: { family: 'Inter', size: 11 } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Inter', size: 11 } }
        }
      },
      ...options
    }
  });
}

function createDoughnutChart(canvasId, labels, data, colors = null) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  const defaultColors = [
    ChartDefaults.colors.primary,
    ChartDefaults.colors.accent,
    ChartDefaults.colors.amber,
    ChartDefaults.colors.purple,
    ChartDefaults.colors.red,
    '#64748b'
  ];

  return new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors || defaultColors,
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      ...ChartDefaults.commonOptions,
      cutout: '68%',
      plugins: {
        ...ChartDefaults.commonOptions.plugins,
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 14,
            font: { family: 'Inter', size: 12 }
          }
        }
      }
    }
  });
}

function createBarChart(canvasId, labels, datasets, options = {}) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  return new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      ...ChartDefaults.commonOptions,
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' }
        },
        x: { grid: { display: false } }
      },
      ...options
    }
  });
}

// Export for use in pages
window.EcoCharts = {
  ChartDefaults,
  createLineChart,
  createDoughnutChart,
  createBarChart
};

// Reusable chart summary utility.
window.EcoSphereChartSummary = function (values) {
  const numbers = values.map(Number).filter(Number.isFinite);

  if (numbers.length === 0) {
    return { count: 0, total: 0, average: 0, maximum: 0 };
  }

  const total = numbers.reduce((sum, value) => sum + value, 0);

  return {
    count: numbers.length,
    total: Number(total.toFixed(2)),
    average: Number((total / numbers.length).toFixed(2)),
    maximum: Math.max(...numbers)
  };
};
