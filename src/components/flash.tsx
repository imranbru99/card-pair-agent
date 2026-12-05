export function FlashCard({
  phrase,
  hint,
  filing,
  meta,
}: {
  phrase: string;
  hint: string;
  filing?: string;
  meta?: string;
}) {
  return (
    <article className="flash">
      <div className="flash-body">
        <p className="flash-brand">Card Pair</p>
        <p className="phrase">{phrase}</p>
        {filing ? <p className="filing-line">{filing}</p> : <p className="filing-line quiet-line">Not filed yet</p>}
        {meta ? <p className="flash-meta">{meta}</p> : null}
      </div>
      <p className="phonetic">{hint}</p>
    </article>
  );
}

export function QueryNote({
  saved,
  error,
  savedText,
  extra,
}: {
  saved?: string;
  error?: string;
  savedText: string;
  extra?: string;
}) {
  const errors: Record<string, string> = {
    confirm: "Tick the confirm box before deleting an account.",
    self: "You cannot delete the account you are signed in with.",
    "last-admin": "Keep at least one active admin.",
    description: "Write a longer role description.",
    email: "Enter a valid support email.",
    card: "That card is not on the desk.",
    mark: "Choose heard or again.",
    archived: "This card is archived. Restore it before marking a flip.",
  };
  if (error && errors[error]) {
    return (
      <p className="alert" role="alert">
        {errors[error]}
      </p>
    );
  }
  if (extra) {
    return (
      <p className="notice" role="status">
        {extra}
      </p>
    );
  }
  if (saved === "queued") {
    return (
      <p className="notice" role="status">
        That HEARD_PCT job is already waiting in the queue.
      </p>
    );
  }
  if (saved === "1") {
    return (
      <p className="notice" role="status">
        {savedText}
      </p>
    );
  }
  return null;
}
