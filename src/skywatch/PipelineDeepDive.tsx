import { MdArrowOutward } from "react-icons/md";
import {
  DEEP_DIVE,
  flowNotes,
  flowSources,
  flowStages,
  flowTables,
  flowViews,
  pipelineSpec,
} from "./content";
import "./pipeline.css";

// A numbered marker on the diagram, matching a note below it.
const Pin = ({ n }: { n: number }) => (
  <span className="swp-pin" aria-label={`see note ${n}`}>
    {n}
  </span>
);

// A connector between two columns; the dashes flow while the diagram is on screen.
const Arrow = ({ label, n }: { label: string; n: number }) => (
  <div className={`swp-arrow swp-arrow-${n}`} aria-hidden="true">
    <span>{label}</span>
  </div>
);

const PipelineDeepDive = () => (
  <section className="sw-section sw-wrap swp" id="pipeline">
    <div className="sw-label" data-reveal>
      <span>03</span> The data pipeline
    </div>
    <h2 className="sw-h2" data-reveal>
      The engineering <span>under the hood.</span>
    </h2>
    <p className="sw-body sw-body-narrow swp-intro" data-reveal>
      A batch ETL pipeline written in Python and run by GitHub Actions three times a day. It reads
      from five public APIs, validates and cleans each record, and loads it into a Supabase
      PostgreSQL database that the website reads from.
    </p>

    <dl className="swp-spec" data-reveal>
      {pipelineSpec.map((s) => (
        <div key={s.k}>
          <dt>{s.k}</dt>
          <dd>{s.v}</dd>
        </div>
      ))}
    </dl>

    <figure className="swp-arch" data-reveal aria-label="Data pipeline architecture">
      <div className="swp-col swp-sources">
        <h4 className="swp-col-title">Sources</h4>
        {flowSources.map((s) => (
          <div className="swp-node" key={s.name}>
            <b>{s.name}</b>
            <span>{s.d}</span>
          </div>
        ))}
      </div>

      <Arrow label="fetch" n={1} />

      <div className="swp-col swp-etl">
        <h4 className="swp-col-title">
          Python ETL <Pin n={1} />
        </h4>
        <p className="swp-runner">GitHub Actions · ingest.yml</p>
        <ol className="swp-stages">
          {flowStages.map((s) => (
            <li key={s.name}>
              <b>{s.name}</b>
              <span>{s.d}</span>
              {s.pin ? <Pin n={s.pin} /> : null}
            </li>
          ))}
        </ol>
      </div>

      <Arrow label="upsert" n={2} />

      <div className="swp-col swp-db">
        <h4 className="swp-col-title">Supabase PostgreSQL</h4>
        <div className="swp-group">
          <em>Tables</em>
          {flowTables.map((t) => (
            <code key={t}>{t}</code>
          ))}
        </div>
        <div className="swp-node swp-node-accent">
          <b>
            Link duplicates <Pin n={5} />
          </b>
          <span>dedupe.py sets duplicate_of</span>
        </div>
        <div className="swp-group">
          <em>SQL views</em>
          {flowViews.map((t) => (
            <code key={t}>{t}</code>
          ))}
        </div>
      </div>

      <Arrow label="read" n={3} />

      <div className="swp-col swp-serve">
        <h4 className="swp-col-title">Serving</h4>
        <div className="swp-node swp-node-dark">
          <b>Website</b>
          <span>React · Vercel</span>
        </div>
      </div>

      <div className="swp-side swp-side-monitor">
        <div className="swp-drop" aria-hidden="true" />
        <div className="swp-node">
          <b>
            Monitor <Pin n={7} />
          </b>
          <span>pipeline_runs · Healthchecks.io</span>
        </div>
      </div>
      <div className="swp-side swp-side-archive">
        <div className="swp-drop" aria-hidden="true" />
        <div className="swp-node">
          <b>
            Archive <Pin n={6} />
          </b>
          <span>archive.yml · monthly SQLite files</span>
        </div>
      </div>
    </figure>

    <ol className="swp-notes">
      {flowNotes.map((note) => (
        <li key={note.n} data-reveal>
          <span className="swp-pin">{note.n}</span>
          <div>
            <h4>{note.title}</h4>
            <p>{note.text}</p>
          </div>
        </li>
      ))}
    </ol>

    <a
      href={DEEP_DIVE}
      target="_blank"
      rel="noreferrer"
      data-cursor="disable"
      className="sw-btn swp-more"
      data-reveal
    >
      Read the full pipeline write-up <MdArrowOutward />
    </a>
  </section>
);

export default PipelineDeepDive;
