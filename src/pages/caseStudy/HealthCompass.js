import React, { Component } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";
import "./HealthCompass.css";
import ArchitectureDiagram from "./ArchitectureDiagram";

const decisions = [
  {
    title: "Astro instead of a client-side SPA framework",
    body:
      "The assessment is content-heavy and mostly static between interactions. Astro renders pages to HTML at build time and ships JavaScript only for the parts that need it, so the flow loads fast on the low-end phones a community health program actually runs on.",
    tradeoff:
      "Tradeoff: Astro defaults to full page loads between routes, so in-memory client state does not survive navigation. That pushed assessment progress onto the server rather than into a client store, which is the reason autosave exists as an API rather than a local cache.",
  },
  {
    title: "Every database write goes through a server function",
    body:
      "The browser never talks to the database. Starting a session, saving each answer and finishing the assessment are separate Netlify Functions that write to Supabase on the server, and row-level security is on for the tables underneath them.",
    tradeoff:
      "Tradeoff: each save is a round trip through a function, which adds a little latency per answer. For health data that was worth it.",
  },
  {
    title: "Tenant check at the edge",
    body:
      "Each partner organization gets its own subdomain. A Netlify Edge Function checks the subdomain before the page loads, and the save endpoint confirms each answer belongs to the organization of the subdomain it came from.",
    tradeoff:
      "Tradeoff: the edge runtime is more limited than a full Node server, so the check there has to stay small. The heavier work stays in regular serverless functions.",
  },
  {
    title: "Scoring on the server, visualization on the client",
    body:
      "The scoring engine runs server-side so results are consistent and the logic is not exposed or modifiable in the browser. D3 then renders the computed result client-side, which keeps the visualization interactive without shipping the scoring rules.",
    tradeoff:
      "Tradeoff: an extra network round trip between submit and results, in exchange for scoring that cannot be tampered with and can be changed without redeploying the client.",
  },
  {
    title: "Email delivery from serverless functions rather than the browser",
    body:
      "Results are emailed through a Netlify serverless function calling Resend. The API credential stays server-side and delivery can be retried and logged independently of the user's session.",
    tradeoff:
      "Tradeoff: one more deployable surface to monitor, versus the alternative of putting a mail provider credential somewhere the client can reach it, which is not an acceptable option.",
  },
];

class HealthCompass extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="case-study-main">
        <Header theme={theme} />
        <div className="case-study-body">
          <Fade bottom duration={800} distance="30px">
            <div className="case-study-header">
              <p
                className="case-study-eyebrow"
                style={{ color: theme.secondaryText }}
              >
                Case study
              </p>
              <h1 className="case-study-title" style={{ color: theme.text }}>
                Health Compass
              </h1>
              <p
                className="case-study-standfirst"
                style={{ color: theme.secondaryText }}
              >
                A bilingual health and social-needs assessment for the
                International Ally Federation, used daily by its community
                health workers. I built and run it end to end.
              </p>
              <ul
                className="case-study-stack"
                style={{ color: theme.secondaryText }}
              >
                <li>TypeScript</li>
                <li>Astro</li>
                <li>Tailwind CSS</li>
                <li>Supabase / PostgreSQL</li>
                <li>D3.js</li>
                <li>Netlify serverless &amp; edge functions</li>
                <li>Resend</li>
                <li>GitHub Actions</li>
              </ul>
            </div>
          </Fade>

          <section className="case-study-section">
            <h2 style={{ color: theme.text }}>Problem</h2>
            <p style={{ color: theme.secondaryText }}>
              The International Ally Federation is a nonprofit working on
              wellbeing and social impact. It needed a wellness assessment
              people could complete themselves, that produced a structured,
              shareable result rather than a raw score, and that worked for a
              bilingual English and Farsi audience.
            </p>
            <p style={{ color: theme.secondaryText }}>
              The assessment is long enough that people do not finish it in one
              sitting, and it collects health-related answers, so partial
              progress has to survive interruption and every record has to stay
              scoped to the organization it belongs to. Those two constraints,
              durable partial state and hard data isolation, drove most of the
              architecture below.
            </p>
          </section>

          <section className="case-study-section">
            <h2 style={{ color: theme.text }}>Architecture</h2>
            <p style={{ color: theme.secondaryText }}>
              Static Astro pages carry the assessment flow. An edge function
              checks which partner organization a subdomain belongs to, and each
              answer is saved through a serverless function into Supabase, with
              row-level security on the tables. On submit, a serverless function
              scores the assessment; results render through D3 and can leave the
              system as a PDF or an email.
            </p>
            <ArchitectureDiagram theme={theme} />
          </section>

          <section className="case-study-section">
            <h2 style={{ color: theme.text }}>Key technical decisions</h2>
            {decisions.map((d) => (
              <div className="decision" key={d.title}>
                <h3 style={{ color: theme.text }}>{d.title}</h3>
                <p style={{ color: theme.secondaryText }}>{d.body}</p>
                <p
                  className="decision-tradeoff"
                  style={{ color: theme.secondaryText }}
                >
                  {d.tradeoff}
                </p>
              </div>
            ))}
          </section>

          <section className="case-study-section">
            <h2 style={{ color: theme.text }}>Outcomes</h2>
            <p style={{ color: theme.secondaryText }}>
              Health Compass is in production. What shipped:
            </p>
            <ul
              className="case-study-list"
              style={{ color: theme.secondaryText }}
            >
              <li>
                A multi-section assessment flow with progress that survives
                leaving and returning.
              </li>
              <li>
                A server-side scoring engine that counts negative answers, so
                a serious issue still gets flagged when the overall score is
                high, and a D3 sunburst of the results.
              </li>
              <li>
                PDF export and email delivery of results through serverless
                functions.
              </li>
              <li>
                A separate subdomain for each partner organization, checked at
                the edge and again on every save.
              </li>
              <li>
                Versioned consent capture, a data deletion and anonymization
                runbook, and security headers.
              </li>
              <li>
                A Not Applicable answer and full keyboard navigation.
              </li>
              <li>
                Bilingual English and Farsi UX, consent-gated GA4 analytics,
                and GitHub Actions CI across Node 18, 20 and 22.
              </li>
            </ul>
          </section>

          <div className="case-study-back">
            <Link to="/projects" style={{ color: theme.text }}>
              Back to projects
            </Link>
          </div>
        </div>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default HealthCompass;
