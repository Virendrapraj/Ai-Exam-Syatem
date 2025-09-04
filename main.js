// JavaScript for handling page navigation and chart rendering

// Function to switch between different sections of the page
function showPage(pageId) {
    // Get all page sections
    const pages = document.querySelectorAll('.page-content');
    
    // Hide all pages by removing the 'active' class
    pages.forEach(page => page.classList.remove('active'));
    
    // Show the selected page by adding the 'active' class
    document.getElementById(pageId).classList.add('active');

    // If the analytics report page is selected, render the chart
    if (pageId === 'analytics-report') {
        renderChart();
    }
}

// Function to render the Chart.js bar chart for analytics
function renderChart() {
    // Check if the chart canvas exists and if a chart instance is already created
    const canvas = document.getElementById('performanceChart');
    if (canvas && !canvas.chart) {
        // Get the 2D rendering context of the canvas
        const ctx = canvas.getContext('2d');
        
        // Create a new Chart.js instance
        canvas.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Exam 1', 'Exam 2', 'Exam 3', 'Exam 4'],
                datasets: [{
                    label: 'Average Score (%)',
                    data: [78, 85, 82, 90],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.5)',
                        'rgba(16, 185, 129, 0.5)',
                        'rgba(245, 158, 11, 0.5)',
                        'rgba(147, 51, 234, 0.5)'
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(147, 51, 234, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
}

// Initialize the first page and render the chart
document.addEventListener('DOMContentLoaded', () => {
    showPage('student-exam');
});
