"use client";

import { useState } from "react";
import { BOOKING_ENDPOINT } from "../config";

const SESSION_TYPES = [
  { value: "Online consultation", hint: "A quick video call to talk through your academy" },
  { value: "45-minute session", hint: "Includes a live diagnostic with one or two students" },
];
const ROLES = ["Owner", "Academic head", "Teacher", "Other"];
const GRADES = ["Grades 1 to 6", "Grades 7 to 12", "Grades 1 to 12 (mixed)", "Other"];
const METHODS = ["Email", "LINE", "WhatsApp", "Phone"];

const CONTACT_LABEL = {
  Email: "Your email",
  LINE: "Your LINE ID",
  WhatsApp: "Your WhatsApp number",
  Phone: "Your phone number",
};

const EMPTY = {
  sessionType: "Online consultation",
  name: "",
  academy: "",
  role: "",
  location: "",
  students: "",
  grades: "",
  challenge: "",
  method: "Email",
  contact: "",
};

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.academy.trim()) e.academy = "Please enter your academy name.";
  if (!v.role) e.role = "Please choose your role.";
  if (!v.location.trim()) e.location = "Please enter your country and city.";
  const n = Number(v.students);
  if (!v.students || !Number.isInteger(n) || n < 1) e.students = "Please enter the number of students.";
  if (!v.grades) e.grades = "Please choose the age range.";
  if (!v.challenge.trim()) e.challenge = "Please tell us your main challenge.";
  if (!v.contact.trim()) e.contact = "Please tell us how to reach you.";
  else if (v.method === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.contact.trim()))
    e.contact = "Please enter a valid email.";
  return e;
}

// Pre-qualification form for booking. Validates on the client and posts to
// BOOKING_ENDPOINT (a TODO-marked handler). Never asks about budget or price.
export default function BookingForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const set = (k) => (ev) => setValues((v) => ({ ...v, [k]: ev.target.value }));
  const isConsult = values.sessionType === "Online consultation";

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    const firstBad = Object.keys(e)[0];
    if (firstBad) {
      document.getElementById(`bk-${firstBad}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, students: Number(values.students), source: "airene-page" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="ar-form ar-form-done">
        <p className="ar-form-done-title">Thank you, {values.name.trim().split(" ")[0]}.</p>
        <p>
          We got your request for {isConsult ? "an online consultation" : "a 45-minute session"}. We&apos;ll reach
          you by {values.method} to set a time.
        </p>
      </div>
    );
  }

  const attrs = (k) => ({
    id: `bk-${k}`,
    name: k,
    "aria-invalid": errors[k] ? "true" : undefined,
    "aria-describedby": errors[k] ? `bk-${k}-err` : undefined,
  });

  const field = (k, label, input, wide = false) => (
    <div className={wide ? "ar-field ar-field-wide" : "ar-field"}>
      <label htmlFor={`bk-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <p id={`bk-${k}-err`} className="ar-error">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="ar-form">
      <fieldset className="ar-types">
        <legend>What would you like?</legend>
        <div className="ar-types-grid">
          {SESSION_TYPES.map((t) => {
            const on = values.sessionType === t.value;
            return (
              <label key={t.value} className={on ? "ar-type ar-type-on" : "ar-type"}>
                <input type="radio" name="sessionType" value={t.value} checked={on} onChange={set("sessionType")} className="sr-only" />
                <span className="ar-type-name">{t.value}</span>
                <span className="ar-type-hint">{t.hint}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="ar-form-grid">
        {field("name", "Your name", <input {...attrs("name")} autoComplete="name" value={values.name} onChange={set("name")} />)}
        {field("academy", "Academy name", <input {...attrs("academy")} autoComplete="organization" value={values.academy} onChange={set("academy")} />)}
        {field(
          "role",
          "Your role",
          <select {...attrs("role")} value={values.role} onChange={set("role")}>
            <option value="">Choose one</option>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        )}
        {field("location", "Country and city", <input {...attrs("location")} placeholder="e.g. Thailand, Bangkok" value={values.location} onChange={set("location")} />)}
        {field("students", "Number of students", <input {...attrs("students")} type="number" inputMode="numeric" min={1} value={values.students} onChange={set("students")} />)}
        {field(
          "grades",
          "Age range of learners",
          <select {...attrs("grades")} value={values.grades} onChange={set("grades")}>
            <option value="">Choose one</option>
            {GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        )}
        {field(
          "challenge",
          "Your main challenge",
          <textarea {...attrs("challenge")} rows={3} placeholder="What do you want to fix first?" value={values.challenge} onChange={set("challenge")} />,
          true
        )}

        <fieldset className="ar-field ar-field-wide">
          <legend>Preferred contact method</legend>
          <div className="ar-methods">
            {METHODS.map((m) => (
              <label key={m} className={values.method === m ? "ar-method ar-method-on" : "ar-method"}>
                <input type="radio" name="method" value={m} checked={values.method === m} onChange={set("method")} className="sr-only" />
                {m}
              </label>
            ))}
          </div>
        </fieldset>

        {field(
          "contact",
          CONTACT_LABEL[values.method],
          <input
            {...attrs("contact")}
            type={values.method === "Email" ? "email" : "text"}
            autoComplete={values.method === "Email" ? "email" : values.method === "LINE" ? "off" : "tel"}
            value={values.contact}
            onChange={set("contact")}
          />,
          true
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="ar-error ar-form-fail">
          Something went wrong sending your details. Please try again.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="ar-btn ar-btn-ink ar-submit">
        {status === "sending" ? "Sending..." : isConsult ? "Book a consultation" : "Book a session"}
      </button>
    </form>
  );
}
