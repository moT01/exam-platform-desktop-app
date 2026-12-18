import type { Task } from "../../exercise-types";
import { Media } from "../media";
import { MultipleChoiceTask } from "./multiple-choice";

export function TaskView({ task }: { task: Task }) {
  switch (task.type) {
    case "multiple_choice":
      return <MultipleChoiceTask task={task} />;
    default:
      return (
        <>
          {task.prompt && <Media media={task.prompt} />}
          <p>[{task.type} — interactive UI not built yet]</p>
        </>
      );
  }
}
