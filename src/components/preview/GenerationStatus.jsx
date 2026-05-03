export function GenerationStatus({ status }) {
  return (
    <section className={`panel generation-status generation-status-${status.type}`}>
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Generation Status</span>
          <h2>{status.message}</h2>
        </div>
      </div>
      {status.errors?.length ? (
        <div className="message-list">
          {status.errors.map((error) => (
            <p key={error} className="error-text">
              {error}
            </p>
          ))}
        </div>
      ) : null}
      {status.warnings?.length ? (
        <div className="message-list">
          {status.warnings.map((warning) => (
            <p key={warning} className="warning-text">
              {warning}
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}

