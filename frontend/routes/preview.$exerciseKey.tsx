import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Media } from "../components/media";
import { TaskView } from "../components/tasks";
import { fixtures } from "../exercise-fixtures";
import "./preview.css";

export const Route = createFileRoute("/preview/$exerciseKey")({
  component: PreviewExercise,
  loader: ({ params }) => {
    const exercise = fixtures[params.exerciseKey];
    if (!exercise) throw notFound();
    return exercise;
  },
});

function PreviewExercise() {
  const exercise = Route.useLoaderData();

  return (
    <>
      <Link to="/" className="back-link">
        &larr; Back to all exercises
      </Link>
      <h1>{exercise.title}</h1>
      <p>{exercise.instructions}</p>
      {exercise.stimuli.map((media, i) => (
        <Media key={i} media={media} />
      ))}
      {exercise.tasks.map((task, i) => (
        <div key={i}>
          <TaskView task={task} />
        </div>
      ))}
    </>
  );
}
