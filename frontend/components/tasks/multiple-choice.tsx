import { useId, useState } from "react";
import type { ChoiceTask } from "../../exercise-types";
import { Media } from "../media";

export function MultipleChoiceTask({
  task,
  onChange,
}: {
  task: ChoiceTask;
  onChange?: (selectedIndex: number) => void;
}) {
  const name = useId();
  const [selected, setSelected] = useState<number>();

  function select(index: number) {
    setSelected(index);
    onChange?.(index);
  }

  return (
    <fieldset>
      <legend>
        <Media media={task.prompt} />
      </legend>
      {task.options.map((option, i) => (
        <label key={i}>
          <input type="radio" name={name} checked={selected === i} onChange={() => select(i)} />
          <Media media={option} />
        </label>
      ))}
    </fieldset>
  );
}
