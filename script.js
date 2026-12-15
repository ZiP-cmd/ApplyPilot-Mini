
/* =================================
   ApplyPilot Mini
   Application Logic
================================= */

// Temporary demonstration data
const applications = [
    {
        company: "Northstar Technologies",
        position: "AI Software Engineer",
        status: "Applied"
    },
    {
        company: "Vertex AI",
        position: "Junior Developer",
        status: "Interviewing"
    },
    {
        company: "Cloudworks",
        position: "Technical Support Specialist",
        status: "Interested"
    }
];

// Update dashboard statistics
function updateDashboard() {

    // Find the dashboard elements
    const totalApplications = document.getElementById(
        "total-applications"
    );

    const totalInterviews = document.getElementById(
        "total-interviews"
    );

    // Calculate application statistics
    const applicationCount = applications.length;

    const interviewCount = applications.filter(
        application => application.status === "Interviewing"
    ).length;

    // Display the results
    totalApplications.textContent = applicationCount;

    totalInterviews.textContent = interviewCount;
}

// Initialize dashboard
updateDashboard();
