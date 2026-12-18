import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { useAttempt } from "../attempt";
import { fixtures } from "../exercise-fixtures";
import { taskTypes } from "../exercise-types";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { view, busy, run } = useAttempt();

  // __MOCK_EXAM__ dev builds have no address bar to navigate to a separate preview route, so the
  // exercise list takes over the home page instead.
  if (__MOCK_EXAM__) return <ExercisePreviewList />;

  if (view.page === "exam") return <Navigate to="/exam" replace />;
  return view.page === "ready" ? (
    <button disabled={busy} onClick={() => run("start")}>
      Start Exam Attempt
    </button>
  ) : (
    <button disabled={busy} onClick={() => run("open_web_app")}>
      Open Exam Platform in Browser
    </button>
  );
}

function ExercisePreviewList() {
  return (
    <>
      <h1>Exercise Preview</h1>
      <ul>
        {Object.entries(fixtures).map(([key, exercise]) => (
          <li key={key}>
            <Link to="/preview/$exerciseKey" params={{ exerciseKey: key }}>
              <big>{exercise.title}</big>
            </Link>
            <ul>
              <li><small>Template: <b>{key}</b></small></li>
              <li><small>Task Types: <b>{taskTypes(exercise.tasks).join(", ")}</b></small></li>
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
