document.addEventListener("DOMContentLoaded", function() {
    const viewAllButton = document.querySelector('.btn');
    const taskContainer = document.querySelector('.tasks ul');
    const backButton = document.querySelector('.back-btn');

    const tasks = [
        "Complete project documentation",
        "Review design mockups",
        "Prepare for team meeting",
        "Update project status report",
        "Fix bugs in the codebase",
        "Conduct code review",
        "Deploy latest changes to the server"
    ];

    // Function to render tasks
    function renderTasks() {
        taskContainer.innerHTML = ''; // Clear existing tasks

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" id="task${index}">
                <label for="task${index}">${task}</label>
            `;
            taskContainer.appendChild(li);
        });
    }

    // "View All Tasks" button navigation
    if (viewAllButton) {
        viewAllButton.addEventListener('click', () => {
            // Redirect to the Task Details page
            window.location.href = "task-details.html";
        });
    }

    // "Back to Dashboard" button navigation
    if (backButton) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default link behavior
            // Redirect to the Dashboard
            window.location.href = "index2.html";
        });
    }

    // Automatically render tasks if on the dashboard
    if (taskContainer) {
        renderTasks();
    }
});