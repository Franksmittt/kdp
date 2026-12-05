"use client";

import { useMemo, useState, type FormEvent } from "react";
import { BUSINESS } from "@/config/site";
import { JOB_LABEL, JOB_TYPES, SUBURBS, type JobType } from "@/lib/lead";

const EXTERIOR_SCOPES = ["Exterior walls", "Roof — tile", "Roof — metal / IBR", "Boundary wall", "Fascias and trims"];
const EMPTY_SCOPES = [
  "Vacant move-out unit (interior)",
  "New build (exterior and interior)",
  "New build (interior only)",
  "Pre-handover snags",
];
const COMPLEX_SCOPES = [
  "Facades",
  "Roofs",
  "Perimeter walls",
  "Phased maintenance plan",
  "Vacant units in the complex",
];

type Props = {
  initialJob?: JobType;
};

type Success = { emailed: boolean; whatsappUrl: string };

export function QuoteForm({ initialJob = "exterior" }: Props) {
  const [jobType, setJobType] = useState<JobType>(initialJob);
  const [scopes, setScopes] = useState<string[]>([]);
  const [emptyConfirmed, setEmptyConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState<Success | null>(null);

  const scopeOptions = useMemo(() => {
    if (jobType === "empty") return EMPTY_SCOPES;
    if (jobType === "complex") return COMPLEX_SCOPES;
    return EXTERIOR_SCOPES;
  }, [jobType]);

  function toggleScope(scope: string) {
    setScopes((current) =>
      current.includes(scope) ? current.filter((item) => item !== scope) : [...current, scope],
    );
  }

  function changeJob(next: JobType) {
    setJobType(next);
    setScopes([]);
    setEmptyConfirmed(false);
    setError("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      suburb: String(form.get("suburb") ?? ""),
      role: String(form.get("role") ?? ""),
      notes: String(form.get("notes") ?? ""),
      hp: String(form.get("hp") ?? ""),
      jobType,
      scopes,
      emptyConfirmed,
    };

    setPending(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        emailed?: boolean;
        whatsappUrl?: string;
      };
      if (!response.ok || !data.ok || !data.whatsappUrl) {
        setError(
          data.error ||
            `We couldn't send your form just now. Please call or WhatsApp Rico directly on ${BUSINESS.phoneDisplay}.`,
        );
        return;
      }
      setSuccess({ emailed: Boolean(data.emailed), whatsappUrl: data.whatsappUrl });
    } catch {
      setError(
        `We couldn't send your form just now. Please call or WhatsApp Rico directly on ${BUSINESS.phoneDisplay}.`,
      );
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className="contact-form-success" role="status" id="quote">
        <p>
          {success.emailed
            ? "Quote request emailed to Rico."
            : "Your quote is ready. Email is not connected on the server yet, so WhatsApp is how Rico gets this now."}
        </p>
        <p>
          <a className="btn-default btn-highlighted" href={success.whatsappUrl}>
            Send photos on WhatsApp now
          </a>
        </p>
        <p>
          Or call <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" id="quote" onSubmit={onSubmit} noValidate>
      <div className="row">
        <div className="form-group col-12 mb-4">
          <label htmlFor="jobType">What needs painting?</label>
          <select
            id="jobType"
            className="form-control"
            value={jobType}
            onChange={(event) => changeJob(event.target.value as JobType)}
          >
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {JOB_LABEL[type]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group col-md-6 mb-4">
          <label htmlFor="quote-name">Name</label>
          <input id="quote-name" name="name" className="form-control" required autoComplete="name" />
        </div>
        <div className="form-group col-md-6 mb-4">
          <label htmlFor="quote-phone">Phone / WhatsApp</label>
          <input
            id="quote-phone"
            name="phone"
            className="form-control"
            required
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
        <div className="form-group col-md-6 mb-4">
          <label htmlFor="quote-email">Email (optional)</label>
          <input id="quote-email" name="email" type="email" className="form-control" autoComplete="email" />
        </div>
        <div className="form-group col-md-6 mb-4">
          <label htmlFor="quote-suburb">Suburb</label>
          <select id="quote-suburb" name="suburb" className="form-control" required defaultValue="Noordheuwel">
            {SUBURBS.map((suburb) => (
              <option key={suburb}>{suburb}</option>
            ))}
          </select>
        </div>

        {jobType !== "exterior" ? (
          <div className="form-group col-12 mb-4">
            <label htmlFor="quote-role">Your role</label>
            <input
              id="quote-role"
              name="role"
              className="form-control"
              placeholder={jobType === "empty" ? "Landlord, agent, builder, or owner" : "Trustee, managing agent, or HOA"}
            />
          </div>
        ) : null}

        <fieldset className="form-group col-12 mb-4">
          <legend>Scope</legend>
          {scopeOptions.map((scope) => (
            <label key={scope} className="d-block">
              <input
                type="checkbox"
                checked={scopes.includes(scope)}
                onChange={() => toggleScope(scope)}
              />{" "}
              {scope}
            </label>
          ))}
        </fieldset>

        {jobType === "exterior" ? (
          <p className="col-12">Exterior work only. We do not paint occupied interior rooms.</p>
        ) : null}

        {jobType === "empty" ? (
          <div className="form-group col-12 mb-4">
            <label>
              <input
                type="checkbox"
                checked={emptyConfirmed}
                onChange={(event) => setEmptyConfirmed(event.target.checked)}
                required
              />{" "}
              I confirm the property is, or will be, completely empty — no residents and no furniture inside.
            </label>
            {!emptyConfirmed ? (
              <p>Occupied interiors are not offered. The unit must be empty before we paint inside.</p>
            ) : null}
          </div>
        ) : null}

        <div className="form-group col-12 mb-4">
          <label htmlFor="quote-notes">Notes</label>
          <textarea id="quote-notes" name="notes" className="form-control" rows={4} />
        </div>

        <div className="form-group col-12" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          <label htmlFor="hp">Leave blank</label>
          <input id="hp" name="hp" tabIndex={-1} autoComplete="off" />
        </div>

        {error ? (
          <p className="col-12" role="alert">
            {error}
          </p>
        ) : null}

        <div className="col-12">
          <button type="submit" className="btn-default btn-highlighted" disabled={pending}>
            {pending ? "Sending…" : "Request a quote"}
          </button>
        </div>
      </div>
    </form>
  );
}
