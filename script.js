// ==================================================
// LIFELINK - EMERGENCY & DONATION NETWORK
// ==================================================

// ================= INITIAL DATA =================

const patients = [
  {
    name: "Kavya Sharma",
    blood: "O+",
    condition: "Internal bleeding, critical",
    treatment: "Emergency surgery underway",
  },
  {
    name: "Sunil Rao",
    blood: "A-",
    condition: "Cardiac arrest stabilized",
    treatment: "Stent placement, ICU observation",
  },
];

const donors = [
  {
    name: "Rahul Verma",
    offer: "O+ Blood",
    availability: "Within 45 min · Bengaluru",
    notes: "Mobile 98XXXXXX24",
  },
  {
    name: "Sara Iyer",
    offer: "Kidney (A+)",
    availability: "Evaluation complete · Chennai",
    notes: "Cross-match pending",
  },
  {
    name: "AirMed Corps",
    offer: "Plasma units",
    availability: "24/7 · Statewide",
    notes: "Cold chain ensured",
  },
];

const organs = [
  {
    type: "Kidney (Left)",
    status: "Viable in 8 hrs",
    priority: "High",
    color: "green",
  },
  {
    type: "Heart",
    status: "Transport from Pune, 3 hrs left",
    priority: "Critical",
    color: "red",
  },
  {
    type: "Liver Segment",
    status: "Stored at 4°C",
    priority: "Medium",
    color: "orange",
  },
  {
    type: "Corneas",
    status: "Ready · 24 hrs window",
    priority: "Ready",
    color: "blue",
  },
  {
    type: "Bone Marrow",
    status: "HLA match pending",
    priority: "Medium",
    color: "orange",
  },
  {
    type: "Blood O-",
    status: "2 units remaining",
    priority: "Critical",
    color: "red",
  },
];

// ================= TOAST NOTIFICATION =================

const toast = document.createElement("div");

toast.style.cssText =
  "position:fixed;bottom:24px;right:24px;background:#1b1b32;color:#fff;padding:14px 22px;border-radius:12px;opacity:0;transition:all .4s;box-shadow:0 16px 32px rgba(0,0,0,0.25);z-index:1000;";

document.body.appendChild(toast);

function showToast(message) {
  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";
  }, 2600);
}

// ================= RENDER PATIENTS =================

function renderPatients() {
  const tbody = document.querySelector("#patientTable tbody");

  if (!tbody) return;

  tbody.innerHTML = "";

  patients.forEach((patient) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${patient.name}</td>
      <td>${patient.blood}</td>
      <td>${patient.condition}</td>
      <td>${patient.treatment || "—"}</td>
    `;

    tbody.appendChild(tr);
  });
}

// ================= RENDER DONORS =================

function renderDonors() {
  const tbody = document.querySelector("#donorTable tbody");

  if (!tbody) return;

  tbody.innerHTML = "";

  donors.forEach((donor) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${donor.name}</td>
      <td>${donor.offer}</td>
      <td>${donor.availability}</td>
      <td>${donor.notes || "—"}</td>
    `;

    tbody.appendChild(tr);
  });
}

// ================= RENDER ORGANS =================

function renderOrgans() {
  const container = document.getElementById("organCards");

  if (!container) return;

  container.innerHTML = "";

  organs.forEach((organ) => {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <span class="badge ${organ.color}">${organ.priority}</span>
      <h3>${organ.type}</h3>
      <p class="mini">${organ.status}</p>
    `;

    container.appendChild(card);
  });
}

// ================= PATIENT DROPDOWN =================

function populatePatientDropdown() {
  const select = document.getElementById("matchPatient");

  if (!select) {
    console.error("Patient dropdown not found in HTML");
    return;
  }

  const previousValue = select.value;

  select.innerHTML = '<option value="">Choose a patient</option>';

  patients.forEach((patient, index) => {
    const option = document.createElement("option");

    option.value = index;

    option.textContent = `${patient.name} (${patient.blood})`;

    select.appendChild(option);
  });

  if (previousValue !== "" && patients[Number(previousValue)]) {
    select.value = previousValue;
  }

  console.log("Patient dropdown populated successfully");
}

// ================= PATIENT REGISTRATION =================

function addPatient(e) {
  e.preventDefault();

  const form = e.target;

  const [name, blood, condition] = Array.from(
    form.querySelectorAll("input,select"),
  ).map((input) => input.value.trim());

  const treatment = form.querySelector("textarea").value.trim();

  patients.unshift({
    name,
    blood,
    condition,
    treatment,
  });

  renderPatients();
  populatePatientDropdown();

  showToast("Patient registered: " + name);

  form.reset();
}

// ================= DONOR REGISTRATION =================

function addDonor(e) {
  e.preventDefault();

  const form = e.target;

  const [name, offer, availability] = Array.from(
    form.querySelectorAll("input"),
  ).map((input) => input.value.trim());

  const notes = form.querySelector("textarea").value.trim();

  donors.unshift({
    name,
    offer,
    availability,
    notes,
  });

  renderDonors();

  showToast("Donor added: " + name);

  form.reset();
}

// ================= USER REGISTRATION =================

function registerUser(e) {
  e.preventDefault();

  const form = e.target;

  const name = form.querySelector("input").value.trim();

  const email = form.querySelector("input[type=email]").value.trim();

  const role = form.querySelector("select").value;

  showToast("Registered " + name + " as " + role);

  const registeredUsers = document.getElementById("registeredUsers");

  if (registeredUsers) {
    registeredUsers.textContent =
      "Latest registration: " + name + " (" + role + ") · " + email;
  }

  form.reset();
}

// ================= NAVIGATION =================

function scrollToSection(id) {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
    });
  }
}

// ================= BLOOD COMPATIBILITY FILTER =================

// Prototype filter only.
// Actual compatibility requires hospital blood-bank testing.

const bloodCompatibility = {
  "O-": ["O-"],
  "O+": ["O-", "O+"],
  "A-": ["O-", "A-"],
  "A+": ["O-", "O+", "A-", "A+"],
  "B-": ["O-", "B-"],
  "B+": ["O-", "O+", "B-", "B+"],
  "AB-": ["O-", "A-", "B-", "AB-"],
  "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
};

// ================= AI DONOR MATCHING =================

async function findDonorMatches() {
  const patientSelect = document.getElementById("matchPatient");

  const results = document.getElementById("matchResults");

  if (!patientSelect || !results) {
    console.error("AI matching HTML elements not found");
    return;
  }

  results.innerHTML = "";

  // Check patient selection

  if (patientSelect.value === "") {
    showToast("Please select a patient first.");
    return;
  }

  const patient = patients[Number(patientSelect.value)];

  if (!patient) {
    showToast("Invalid patient selection.");
    return;
  }

  const compatibleGroups = bloodCompatibility[patient.blood];

  if (!compatibleGroups) {
    results.textContent = "Unable to identify this blood group.";
    return;
  }

  // Filter registered blood donors

  const matches = donors.filter((donor) => {
    const bloodMatch = donor.offer
      .trim()
      .match(/^(AB|A|B|O)([+-])\s*(?:BLOOD)?$/i);

    if (!bloodMatch) return false;

    const donorBlood = bloodMatch[1].toUpperCase() + bloodMatch[2];

    return compatibleGroups.includes(donorBlood);
  });

  if (matches.length === 0) {
    results.textContent = "No potential blood donor candidates found.";

    return;
  }

  // Loading message

  results.textContent =
    "✨ Gemini AI is analyzing potential donor candidates...";

  try {
    // Send candidates to backend

    const response = await fetch("/api/recommend-donors", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        patient: {
          blood: patient.blood,
          location: patient.location || "Not provided",
        },

        candidates: matches.map((donor) => ({
          name: donor.name,
          offer: donor.offer,
          availability: donor.availability,
          location: donor.availability || "Not provided",
          notes: donor.notes || "Not provided",
        })),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "AI recommendation failed");
    }

    // Display Gemini recommendation

    results.innerHTML = "";

    const aiCard = document.createElement("div");

    aiCard.className = "card";

    const aiHeading = document.createElement("h3");

    aiHeading.textContent = "✨ Gemini AI Donor Recommendation";

    const aiText = document.createElement("p");

    aiText.textContent = data.recommendation || "No recommendation returned.";

    aiCard.append(aiHeading, aiText);

    results.appendChild(aiCard);

    // Display potential donor candidates

    const candidateHeading = document.createElement("h3");

    candidateHeading.textContent = "Potential Donor Candidates";

    results.appendChild(candidateHeading);

    matches.forEach((donor) => {
      const card = document.createElement("div");

      card.className = "card";

      const heading = document.createElement("h3");

      heading.textContent = donor.name;

      const offer = document.createElement("p");

      offer.textContent = "Offering: " + donor.offer;

      const availability = document.createElement("p");

      availability.textContent = "Availability: " + donor.availability;

      const status = document.createElement("p");

      status.textContent =
        "Preliminary candidate – hospital verification required.";

      card.append(heading, offer, availability, status);

      results.appendChild(card);
    });

    showToast(matches.length + " potential donor candidate(s) found.");
  } catch (error) {
    console.error("Donor recommendation error:", error);

    results.textContent =
      "AI recommendations are temporarily unavailable. Please try again.";
  }
}

// ================= INITIALIZE WEBSITE =================

renderPatients();
renderDonors();
renderOrgans();
populatePatientDropdown();

console.log("LifeLink application initialized successfully.");
