document.addEventListener("DOMContentLoaded", () => {
    // "View All Tasks" button navigation
    const viewAllButton = document.querySelector('.btn');
    
    if (viewAllButton) {
        viewAllButton.addEventListener('click', () => {
            // Redirect to the Task Details page
            window.location.href = "task-details.html";
        });
    }

    // "Back to Dashboard" button navigation
    const backButton = document.querySelector('.back-btn');
    
    if (backButton) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior
            // Redirect to the Dashboard
            window.location.href = "index2.html";
        });
    }
});