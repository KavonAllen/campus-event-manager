// Campus Event Manager - Frontend Integration

// Store the login token for the current browser session.
let authToken = sessionStorage.getItem("authToken");

// Get references to the HTML elements.
const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");

const loginForm = document.getElementById("login-form");
const eventForm = document.getElementById("event-form");

const loginMessage = document.getElementById("login-message");
const eventMessage = document.getElementById("event-message");

const eventList = document.getElementById("event-list");

const logoutButton = document.getElementById("logout-button");
const refreshButton = document.getElementById("refresh-button");
const cancelButton = document.getElementById("cancel-button");

const formHeading = document.getElementById("form-heading");
const submitButton = document.getElementById("submit-button");

// Helper function to display messages.
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `message ${type}`;
}

// Helper function to make authenticated API requests.
async function apiRequest(url, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
    }

    const response = await fetch(url, {
        ...options,
        headers
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
    }

    return result;
}

// Display the login or dashboard section.
function updateInterface() {
    const loggedIn = Boolean(authToken);

    loginSection.hidden = loggedIn;
    dashboardSection.hidden = !loggedIn;

    if (loggedIn) {
        loadEvents();
    }
}

// Handle user login.
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    showMessage(loginMessage, "Logging in...", "");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const result = await apiRequest("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });

        authToken = result.token;

        sessionStorage.setItem("authToken", authToken);

        loginForm.reset();

        showMessage(loginMessage, "Login successful!", "success");

        updateInterface();

    } catch (error) {
        showMessage(loginMessage, error.message, "error");
    }
});

// Retrieve and display stored events.
async function loadEvents() {
    eventList.textContent = "Loading events...";

    try {
        const result = await apiRequest("/api/events");

        eventList.replaceChildren();

        if (!result.data || result.data.length === 0) {
            eventList.textContent = "No events have been added yet.";
            return;
        }

        result.data.forEach(function (event) {
            const card = document.createElement("div");
            card.className = "event-card";

            const title = document.createElement("h3");
            title.textContent = event.title;

            const description = document.createElement("p");
            description.textContent = event.description;

            const location = document.createElement("p");
            location.textContent = `Location: ${event.location}`;

            const date = document.createElement("p");
            date.textContent =
                `Date: ${new Date(event.date).toLocaleDateString()}`;

            const organizer = document.createElement("p");
            organizer.textContent = `Organizer: ${event.organizer}`;

            const actions = document.createElement("div");
            actions.className = "event-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", function () {
                editEvent(event);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener("click", function () {
                deleteEvent(event._id);
            });

            actions.append(editButton, deleteButton);

            card.append(
                title,
                description,
                location,
                date,
                organizer,
                actions
            );

            eventList.appendChild(card);
        });

    } catch (error) {
        eventList.textContent = error.message;
    }
}

// Handle adding and updating events.
eventForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const eventId = document.getElementById("event-id").value;

    const eventData = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        organizer: document.getElementById("organizer").value.trim()
    };

    const isEditing = Boolean(eventId);

    const url = isEditing
        ? `/api/events/${encodeURIComponent(eventId)}`
        : "/api/events";

    const method = isEditing ? "PUT" : "POST";

    try {
        const result = await apiRequest(url, {
            method: method,
            body: JSON.stringify(eventData)
        });

        showMessage(eventMessage, result.message, "success");

        resetEventForm();

        await loadEvents();

    } catch (error) {
        showMessage(eventMessage, error.message, "error");
    }
});

// Load an event into the form for editing.
function editEvent(event) {
    document.getElementById("event-id").value = event._id;
    document.getElementById("title").value = event.title;
    document.getElementById("description").value = event.description;
    document.getElementById("location").value = event.location;

    document.getElementById("date").value =
        new Date(event.date).toISOString().slice(0, 10);

    document.getElementById("organizer").value = event.organizer;

    formHeading.textContent = "Edit Event";
    submitButton.textContent = "Update Event";
    cancelButton.hidden = false;

    document.getElementById("event-form").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete an event.
async function deleteEvent(eventId) {
    const confirmed = confirm(
        "Are you sure you want to delete this event?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const result = await apiRequest(
            `/api/events/${encodeURIComponent(eventId)}`,
            {
                method: "DELETE"
            }
        );

        showMessage(eventMessage, result.message, "success");

        await loadEvents();

    } catch (error) {
        showMessage(eventMessage, error.message, "error");
    }
}

// Reset the event form.
function resetEventForm() {
    eventForm.reset();

    document.getElementById("event-id").value = "";

    formHeading.textContent = "Add New Event";
    submitButton.textContent = "Add Event";

    cancelButton.hidden = true;
}

// Cancel editing an event.
cancelButton.addEventListener("click", function () {
    resetEventForm();

    showMessage(eventMessage, "", "");
});

// Refresh the event list.
refreshButton.addEventListener("click", function () {
    loadEvents();
});

// Log out the current user.
logoutButton.addEventListener("click", function () {
    authToken = null;

    sessionStorage.removeItem("authToken");

    resetEventForm();

    eventList.replaceChildren();

    showMessage(loginMessage, "You have logged out.", "success");

    updateInterface();
});

// Check whether a login token already exists.
updateInterface();
