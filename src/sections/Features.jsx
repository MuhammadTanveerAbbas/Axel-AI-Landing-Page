import { useMemo, useState } from "react";
import { demoPrompts } from "../constants/index.jsx";

const score = (prompt, text) => {
  const words = text
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  const hay =
    `${prompt.label} ${prompt.user} ${prompt.reply} ${prompt.items.join(" ")}`.toLowerCase();
  return words.reduce((total, word) => total + (hay.includes(word) ? 1 : 0), 0);
};

const TryAxel = () => {
  const [task, setTask] = useState("");
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");

  const answer = useMemo(() => {
    if (!sent) return null;
    const ranked = demoPrompts
      .map((prompt) => ({ prompt, points: score(prompt, sent) }))
      .sort((a, b) => b.points - a.points);
    return ranked[0].prompt;
  }, [sent]);

  const submit = (event) => {
    event.preventDefault();
    if (!task.trim()) {
      setError("Type a task first, or pick one of the examples.");
      setSent("");
      return;
    }
    setError("");
    setSent(task.trim());
  };

  const pick = (prompt) => {
    setTask(prompt.user);
    setError("");
    setSent(prompt.user);
  };

  return (
    <section id="try" className="section">
      <div className="container-page text-center">
        <h2 className="statement mx-auto max-w-[22ch] text-balance">
          Hand Axel the job you keep putting off.
        </h2>
        <p className="lead mx-auto mt-8 max-w-[34rem] text-pretty">
          Type a task, or pick an example. Axel shows what it would do with it,
          right here in the demo.
        </p>

        <div className="mx-auto mt-12 max-w-[620px] text-left">
          <form
            onSubmit={submit}
            noValidate
            className="flex flex-col gap-3 rounded-panel bg-panel p-4 md:p-5"
          >
            <label htmlFor="try-task" className="sr-only">
              Your task
            </label>
            <div className="flex flex-wrap gap-3">
              <input
                id="try-task"
                type="text"
                value={task}
                onChange={(event) => setTask(event.target.value)}
                maxLength={200}
                autoComplete="off"
                spellCheck="false"
                placeholder="Cut this recording into clips with captions"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "try-error" : undefined}
                className="field min-w-0 flex-[1_1_14rem] text-[18px]"
              />
              <button type="submit" className="btn-main">
                Try it
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <p className="label-mono text-ink-3">
              Demo · No sign-up · One task
            </p>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="label-mono mr-1 text-ink-3">Examples</span>
            {demoPrompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => pick(prompt)}
                className="pill-label border-ink/40 text-[14px] transition-colors duration-200 hover:bg-accent-soft max-[767px]:min-h-11"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-6">
            {error && (
              <p id="try-error" className="text-[14px] text-danger">
                {error}
              </p>
            )}

            {answer && (
              <div className="demo-rise rounded-panel border border-line bg-panel p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="pill-label text-[13px]">Axel's answer</span>
                  <span className="label-mono text-ink-3">Closest example</span>
                </div>
                <p className="mt-4 ml-auto max-w-[85%] rounded-[16px] rounded-br-[6px] border border-ink/25 px-4 py-2.5 text-[15px] leading-snug">
                  {sent}
                </p>
                <p className="mt-4 text-[16px] leading-snug text-ink-2">
                  {answer.reply}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {answer.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="label-mono text-ink-3"
                      >
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="label-mono mt-5 border-t border-line pt-3 text-ink-3">
                  This demo draws from three prepared examples. The live check
                  runs in the app.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TryAxel;
