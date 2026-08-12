const API_URL = "http://127.0.0.1:5000";
const events = [

  {
    id: 1,
    name: "AI & Future Tech Summit",
    category: "Technology",
    date: "2026-08-22",
    time: "10:00",
    venue: "Main Auditorium",
    seats: 120,
    description:
      "Explore artificial intelligence, emerging technologies and career opportunities.",
    emoji: "🤖"
  },

  {
    id: 2,
    name: "Web Development Workshop",
    category: "Workshop",
    date: "2026-08-25",
    time: "09:30",
    venue: "Computer Lab 2",
    seats: 45,
    description:
      "Build a responsive web application using HTML, CSS and JavaScript.",
    emoji: "💻"
  },

  {
    id: 3,
    name: "Career & Placement Seminar",
    category: "Seminar",
    date: "2026-08-28",
    time: "14:00",
    venue: "Seminar Hall",
    seats: 200,
    description:
      "Learn how to prepare your resume, LinkedIn profile and technical interviews.",
    emoji: "🎓"
  },

  {
    id: 4,
    name: "Campus Cultural Fest",
    category: "Cultural",
    date: "2026-09-02",
    time: "16:00",
    venue: "College Grounds",
    seats: 500,
    description:
      "A celebration of music, dance, art and student talent.",
    emoji: "🎭"
  },

  {
    id: 5,
    name: "Hackathon 2026",
    category: "Technology",
    date: "2026-09-06",
    time: "09:00",
    venue: "Innovation Center",
    seats: 80,
    description:
      "Team up, solve real-world problems and build an innovative prototype.",
    emoji: "🚀"
  },

  {
    id: 6,
    name: "Python Project Bootcamp",
    category: "Workshop",
    date: "2026-09-10",
    time: "10:00",
    venue: "Programming Lab",
    seats: 60,
    description:
      "Turn Python basics into a practical mini project with guided development.",
    emoji: "🐍"
  }

];


let registrations =
  JSON.parse(localStorage.getItem("eventRegistrations") || "[]");


const $ = id => document.getElementById(id);


function formatDate(date) {

  return new Date(date + "T00:00:00")
    .toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric"
      }
    );

}


function categoryClass(category) {

  return category.toLowerCase();

}


/* DISPLAY EVENTS */

function renderEvents() {

  const search =
    $("searchInput").value.toLowerCase();

  const category =
    $("categoryFilter").value;


  const filtered = events.filter(event => {

    const matchesSearch =
      event.name.toLowerCase().includes(search) ||
      event.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" ||
      event.category === category;

    return matchesSearch && matchesCategory;

  });


  $("eventCount").textContent =
    `${filtered.length} event${filtered.length !== 1 ? "s" : ""}`;


  if (!filtered.length) {

    $("eventGrid").innerHTML =
      `<div>No events found. Try another search.</div>`;

    return;

  }


  $("eventGrid").innerHTML =
    filtered.map(event => `

      <article class="event-card">

        <div class="event-top ${categoryClass(event.category)}">

          <span class="tag">
            ${event.category}
          </span>

          <span class="emoji">
            ${event.emoji}
          </span>

        </div>


        <div class="event-body">

          <h3>
            ${event.name}
          </h3>


          <div class="meta">
            📅 ${formatDate(event.date)}
            &nbsp; • &nbsp;
            🕐 ${event.time}
          </div>


          <div class="meta">
            📍 ${event.venue}
            &nbsp; • &nbsp;
            👥 ${event.seats} seats
          </div>


          <p class="description">
            ${event.description}
          </p>


          <div class="card-actions">

            <button
              class="outline-btn"
              onclick="showDetails(${event.id})">

              Details

            </button>


            <button
              class="primary-btn"
              onclick="openRegistration(${event.id})">

              Register

            </button>

          </div>

        </div>

      </article>

    `).join("");

}


/* EVENT DETAILS */

function showDetails(id) {

  const event =
    events.find(e => e.id === id);


  $("detailsContent").innerHTML = `

    <div class="detail-head">

      <span class="tag">
        ${event.category}
      </span>

      <h2>
        ${event.emoji}
        ${event.name}
      </h2>

    </div>


    <div class="detail-list">

      <div>
        📅 <b>Date:</b>
        ${formatDate(event.date)}
      </div>

      <div>
        🕐 <b>Time:</b>
        ${event.time}
      </div>

      <div>
        📍 <b>Venue:</b>
        ${event.venue}
      </div>

      <div>
        👥 <b>Seats:</b>
        ${event.seats}
      </div>

    </div>


    <p class="detail-description">
      ${event.description}
    </p>


    <button
      class="primary-btn"
      onclick="
        closeModal('detailsModal');
        openRegistration(${event.id})
      ">

      Register for Event

    </button>

  `;


  openModal("detailsModal");

}


/* REGISTRATION */

function openRegistration(id) {

  const event =
    events.find(e => e.id === id);


  $("registerContent").innerHTML = `

    <p class="eyebrow">
      REGISTER
    </p>

    <h2>
      ${event.name}
    </h2>

    <p class="meta">
      ${formatDate(event.date)}
      •
      ${event.time}
      •
      ${event.venue}
    </p>


    <form id="registrationForm" class="form-grid">

      <input
        type="hidden"
        name="eventId"
        value="${event.id}"
      >


      <label>
        Full Name

        <input
          name="name"
          required
          placeholder="Enter your full name"
        >

      </label>


      <label>
        Student ID

        <input
          name="studentId"
          required
          placeholder="e.g. 23A81A0001"
        >

      </label>


      <label>
        Email

        <input
          name="email"
          type="email"
          required
          placeholder="student@example.com"
        >

      </label>


      <label>
        Phone

        <input
          name="phone"
          type="tel"
          required
          placeholder="10-digit mobile number"
        >

      </label>


      <label class="full">

        Department

        <select name="department">

          <option>CSE</option>
          <option>ECE</option>
          <option>EEE</option>
          <option>MECH</option>
          <option>CIVIL</option>
          <option>Other</option>

        </select>

      </label>


      <button
        class="primary-btn full"
        type="submit">

        Confirm Registration

      </button>

    </form>

  `;


  $("registrationForm")
    .addEventListener(
      "submit",
      submitRegistration
    );


  openModal("registerModal");

}


/* SUBMIT REGISTRATION */

function submitRegistration(eventObject) {

  eventObject.preventDefault();


  const data =
    Object.fromEntries(
      new FormData(eventObject.target)
    );


  const event =
    events.find(
      e => e.id == data.eventId
    );


  registrations.push({

    ...data,

    eventName: event.name,

    date: event.date,

    time: event.time,

    venue: event.venue,

    registeredAt:
      new Date().toISOString()

  });


  localStorage.setItem(
    "eventRegistrations",
    JSON.stringify(registrations)
  );


  closeModal("registerModal");


  $("successMessage").textContent =
    `Your seat for "${event.name}" is reserved.
     A confirmation will be sent to ${data.email}.`;


  openModal("successModal");


  updateDashboard();

}


/* MY REGISTRATIONS */

function renderRegistrations() {

  const box =
    $("registrationsList");


  if (!registrations.length) {

    box.innerHTML = `

      <div class="registration-card">

        <div>

          <h3>
            No registrations yet
          </h3>

          <p class="meta">
            Browse events and register
            for your first event.
          </p>

        </div>


        <button
          class="primary-btn"
          onclick="goTo('home')">

          Browse Events

        </button>

      </div>

    `;

    return;

  }


  box.innerHTML =
    registrations
      .slice()
      .reverse()
      .map(registration => `

        <div class="registration-card">

          <div>

            <span class="status">
              ✓ Registered
            </span>

            <h3>
              ${registration.eventName}
            </h3>

            <p class="meta">
              📅 ${formatDate(registration.date)}
              •
              🕐 ${registration.time}
              •
              📍 ${registration.venue}
            </p>

            <p class="meta">
              Student:
              ${registration.name}

              •

              ID:
              ${registration.studentId}
            </p>

          </div>


          <button
            class="outline-btn"
            onclick="
              cancelRegistration(
                '${registration.registeredAt}'
              )
            ">

            Cancel

          </button>

        </div>

      `)
      .join("");

}


/* CANCEL REGISTRATION */

function cancelRegistration(time) {

  registrations =
    registrations.filter(
      registration =>
        registration.registeredAt !== time
    );


  localStorage.setItem(
    "eventRegistrations",
    JSON.stringify(registrations)
  );


  renderRegistrations();

  updateDashboard();

}


/* ADMIN DASHBOARD */

function updateDashboard() {

  $("statEvents").textContent =
    events.length;


  $("statRegistrations").textContent =
    registrations.length;


  $("statSeats").textContent =
    events.reduce(
      (total, event) =>
        total + event.seats,
      0
    );


  $("statCategories").textContent =
    new Set(
      events.map(event => event.category)
    ).size;


  $("adminTable").innerHTML =
    events.map(event => `

      <tr>

        <td>
          <b>
            ${event.name}
          </b>
        </td>

        <td>
          ${event.category}
        </td>

        <td>
          ${formatDate(event.date)}
        </td>

        <td>
          ${event.seats}
        </td>

        <td>
          <span class="status">
            Open
          </span>
        </td>

      </tr>

    `).join("");

}


/* MODALS */

function openModal(id) {

  $(id).classList.remove("hidden");

}


function closeModal(id) {

  $(id).classList.add("hidden");

}


/* NAVIGATION */

function goTo(page) {

  document
    .querySelectorAll(".page")
    .forEach(
      pageElement =>
        pageElement.classList.remove(
          "active-page"
        )
    );


  $(page + "Page")
    .classList.add("active-page");


  document
    .querySelectorAll(".nav-link")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.page === page
      );

    });


  if (page === "registrations") {

    renderRegistrations();

  }


  if (page === "admin") {

    updateDashboard();

  }


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* NAV BUTTONS */

document
  .querySelectorAll(".nav-link")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => goTo(button.dataset.page)
    );

  });


/* EXPLORE BUTTON */

$("exploreBtn")
  .addEventListener(
    "click",
    () => {

      document
        .getElementById("eventsSection")
        .scrollIntoView({
          behavior: "smooth"
        });

    }
  );


/* SEARCH */

$("searchInput")
  .addEventListener(
    "input",
    renderEvents
  );


/* FILTER */

$("categoryFilter")
  .addEventListener(
    "change",
    renderEvents
  );


/* ADD EVENT */

$("addEventBtn")
  .addEventListener(
    "click",
    () => openModal("addEventModal")
  );


/* CREATE EVENT */

$("addEventForm")
  .addEventListener(
    "submit",
    eventObject => {

      eventObject.preventDefault();


      const data =
        Object.fromEntries(
          new FormData(eventObject.target)
        );


      events.push({

        id: Date.now(),

        name: data.name,

        category: data.category,

        date: data.date,

        time: data.time,

        venue: data.venue,

        seats: Number(data.seats),

        description: data.description,

        emoji: "📌"

      });


      eventObject.target.reset();


      closeModal("addEventModal");


      renderEvents();

      updateDashboard();

    }
  );


/* CLOSE BUTTONS */

document
  .querySelectorAll("[data-close]")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => closeModal(
        button.dataset.close
      )
    );

  });


/* CLICK OUTSIDE MODAL */

document
  .querySelectorAll(".modal")
  .forEach(modal => {

    modal.addEventListener(
      "click",
      eventObject => {

        if (
          eventObject.target === modal
        ) {

          closeModal(modal.id);

        }

      }
    );

  });


/* INITIAL LOAD */


const API_URL = "http://127.0.0.1:5000";

async function loadEvents() {
    try {
        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const events = await response.json();

        console.log("Events from backend:", events);

        // Your existing event rendering function
        renderEvents(events);

    } catch (error) {
        console.error("Backend connection error:", error);
    }
}


renderEvents(events);
loadEvents();


