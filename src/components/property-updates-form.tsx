"use client";

import type { FormEvent } from "react";

export function PropertyUpdatesForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const interest = String(form.get("interest") ?? "All property updates");
    const subject = encodeURIComponent("Property updates subscription");
    const body = encodeURIComponent(
      `Hello FAB Tefillah Properties,\n\nPlease add me to your property updates list.\n\nName: ${name}\nEmail: ${email}\nUpdates requested: ${interest}`,
    );

    window.location.href = `mailto:hello@fabproperties.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="property-updates-form" onSubmit={handleSubmit}>
      <div className="updates-form-row">
        <label>
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="updates-form-row updates-form-action">
        <label>
          <span>I&apos;m interested in</span>
          <select name="interest" defaultValue="New listings and open houses">
            <option>New listings and open houses</option>
            <option>Properties for sale</option>
            <option>Rental opportunities</option>
            <option>All property updates</option>
          </select>
        </label>
        <button type="submit">
          Join property updates <span aria-hidden="true">→</span>
        </button>
      </div>
      <p>
        We&apos;ll only contact you about FAB listings, open houses, and property
        news. You can unsubscribe at any time.
      </p>
    </form>
  );
}
