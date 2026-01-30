import React from "react";
import { Link } from "react-router-dom";
import { LEGAL_META } from "../content/legalText.js";

export default function Home() {
  return (
    <div className="card">
      <div className="h1">Detective Mind — Legal</div>
      <p className="p muted">
        Use these links for your Google Play listing and in-app legal
        references.
      </p>

      <hr className="hr" />

      <div className="h2">Pages</div>
      <ul className="list">
        <li>
          <Link to="/privacy">Privacy Policy</Link>
        </li>
        <li>
          <Link to="/terms">Terms & Conditions</Link>
        </li>
        <li>
          <Link to="/consent">Consent & Data Use Notice</Link>
        </li>
      </ul>

      <div className="h2">Customize</div>

      <p className="p muted">
        Support:{" "}
        <a href={`mailto:${LEGAL_META.supportEmail}`}>
          {LEGAL_META.supportEmail}
        </a>
      </p>
    </div>
  );
}
