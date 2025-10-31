import {
  ChangeEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useToggle } from "./useToggle";
import { useKeysEvents } from "./useKeysEvents";

type useControlledInputProps = {
  defaultValue?: string;
  handlerChange?: (value: string) => void;
  validateEmpty?: boolean;
  onKey?: {
    action: () => void;
    key: string;
    shift?: boolean;
    ctrl?: boolean;
  }[];
};
const useControlledInput = ({
  defaultValue,
  validateEmpty = true,
  handlerChange,
  onKey,
}: useControlledInputProps) => {
  const { addKeyEvent, haveEvent, emitKeyEvent, clearKeysEvents } =
    useKeysEvents();
  const [value, setValue] = useState(defaultValue ?? "");
  const { toggle: toggleIsEmpty, value: isEmpty } = useToggle(false);

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    const key = event.key;
    const fullKey =
      key.toLowerCase() +
      `${event.ctrlKey ? "+ctrl" : ""}` +
      `${event.shiftKey ? "+shift" : ""}`;
    if (haveEvent(fullKey)) {
      emitKeyEvent(fullKey);
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.currentTarget.value;
      handlerChange && handlerChange(value);
      if (validateEmpty) {
        if (value.trim() === "") toggleIsEmpty(true)();
        else toggleIsEmpty(false)();
      }
      setValue(value);
    },
    [handlerChange]
  );

  const reset = useCallback(() => {
    setValue("");
  }, []);

  const registerKeys = useCallback(() => {
    if (!onKey) return;

    for (const eventKey of onKey) {
      const { action, key, ctrl, shift } = eventKey;
      addKeyEvent(
        key.toLowerCase() +
          `${ctrl ? "+ctrl" : ""}` +
          `${shift ? "+shift" : ""}`,
        action
      );
    }
  }, [onKey]);
  useEffect(() => {
    registerKeys();
    return clearKeysEvents;
  }, [onKey]);
  return { value, isEmpty, reset, events: { onChange, onKeyDown } };
};

export { useControlledInput };
