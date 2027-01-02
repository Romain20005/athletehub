
import {
  getAllRunningSessions,
  addRunningSession,
  updateRunningSession,
  deleteRunningSession
} from "../data/running-repository.js";

import { calculateSessionPace } from "../domain/running/running-pace.js";

function getToday() {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function formatDistance(distanceHundredths) {
  return (Number(distanceHundredths) / 100).toFixed(2);
}

function formatDuration(durationTenths) {
  return (Number(durationTenths) / 10).toFixed(1);
}

export function renderRunningPage(container) {
  let editingId = null;

  container.replaceChildren();

  const heading = createElement("h1", "", "Running");
  const description = createElement(
    "p",
    "running-description",
    "Track your running sessions and monitor your progress."
  );

  const formSection = createElement("section", "running-form panel");
  const formHeading = createElement("h2", "", "Add a running session");

  const form = document.createElement("form");
  form.className = "running-form-fields";

  const dateLabel = createElement("label", "", "Date");
  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.name = "date";
  dateInput.max = getToday();
  dateInput.required = true;
  dateLabel.append(dateInput);

  const distanceLabel = createElement("label", "", "Distance (km)");
  const distanceInput = document.createElement("input");
  distanceInput.type = "number";
  distanceInput.name = "distance";
  distanceInput.min = "0.01";
  distanceInput.max = "500";
  distanceInput.step = "0.01";
  distanceInput.placeholder = "e.g. 5.00";
  distanceInput.required = true;
  distanceLabel.append(distanceInput);

  const durationLabel = createElement("label", "", "Duration (minutes)");
  const durationInput = document.createElement("input");
  durationInput.type = "number";
  durationInput.name = "duration";
  durationInput.min = "0.1";
  durationInput.max = "1440";
  durationInput.step = "0.1";
  durationInput.placeholder = "e.g. 28.5";
  durationInput.required = true;
  durationLabel.append(durationInput);

  const submitButton = createElement(
    "button",
    "running-submit-button",
    "Save session"
  );
  submitButton.type = "submit";

  const cancelButton = createElement(
    "button",
    "running-cancel-button",
    "Cancel editing"
  );
  cancelButton.type = "button";
  cancelButton.hidden = true;

  const feedback = createElement("p", "running-feedback", "");
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");

  form.append(
    dateLabel,
    distanceLabel,
    durationLabel,
    submitButton,
    cancelButton,
    feedback
  );

  formSection.append(formHeading, form);

  const sessionsSection = createElement("section", "running-sessions");
  const sessionsHeading = createElement("h2", "", "Your running sessions");
  const sessionsList = createElement("div", "running-session-list");

  sessionsSection.append(sessionsHeading, sessionsList);

  container.append(heading, description, formSection, sessionsSection);

  function resetForm() {
    editingId = null;
    form.reset();
    dateInput.max = getToday();
    submitButton.textContent = "Save session";
    cancelButton.hidden = true;
    formHeading.textContent = "Add a running session";
    feedback.textContent = "";
  }

  function renderSessions() {
    sessionsList.replaceChildren();

    const sessions = getAllRunningSessions()
      .sort((a, b) => b.date.localeCompare(a.date));

    if (sessions.length === 0) {
      sessionsList.append(
        createElement(
          "p",
          "running-empty-state",
          "No running sessions yet. Add your first run above!"
        )
      );
      return;
    }

    sessions.forEach((session) => {
      const card = createElement("article", "running-session-card");

      const date = createElement("h3", "", session.date);

      const distance = createElement(
        "p",
        "",
        `Distance: ${formatDistance(session.distanceHundredths)} km`
      );

      const duration = createElement(
        "p",
        "",
        `Duration: ${formatDuration(session.durationTenths)} minutes`
      );

      const pace = createElement(
        "p",
        "",
        `Pace: ${calculateSessionPace(session)}`
      );

      const actions = createElement("div", "running-session-actions");

      const editButton = createElement("button", "", "Edit");
      editButton.type = "button";

      editButton.addEventListener("click", () => {
        editingId = session.id;

        dateInput.value = session.date;
        distanceInput.value = formatDistance(session.distanceHundredths);
        durationInput.value = formatDuration(session.durationTenths);

        submitButton.textContent = "Update session";
        cancelButton.hidden = false;
        formHeading.textContent = "Edit running session";
        feedback.textContent = "";

        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      const deleteButton = createElement("button", "", "Delete");
      deleteButton.type = "button";

      deleteButton.addEventListener("click", () => {
        const deleted = deleteRunningSession(session.id);

        if (deleted) {
          if (editingId === session.id) {
            resetForm();
          }

          renderSessions();
        }
      });

      actions.append(editButton, deleteButton);
      card.append(date, distance, duration, pace, actions);
      sessionsList.append(card);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = {
      date: dateInput.value,
      distance: distanceInput.value,
      duration: durationInput.value
    };

    const today = getToday();

    const result = editingId
      ? updateRunningSession(editingId, input, today)
      : addRunningSession(input, today);

    if (!result.success) {
      feedback.textContent = Object.values(result.errors).join(" ");
      return;
    }

    resetForm();
    renderSessions();
  });

  cancelButton.addEventListener("click", resetForm);

  renderSessions();
}
