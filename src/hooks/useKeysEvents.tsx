import { EventEmitter } from "@utils/EventEmitter";
import { useCallback } from "react";

type useKeysEvents = {
  [key: string]: () => void;
};

const useKeysEvents = () => {
  const events = new EventEmitter();

  const addKeyEvent = useCallback((key: string, callback: () => void) => {
    events.addEvent(key);
    return events.subscribe(key, callback);
  }, []);

  const removeKeyEvents = useCallback((key: string) => {
    events.removeEvent(key);
  }, []);

  const emitKeyEvent = useCallback((key: string) => {
    events.emit(key);
  }, []);

  const haveEvent = events.has.bind(events);
  const clearKeysEvents = events.reset.bind(events);

  return {
    addKeyEvent,
    removeKeyEvents,
    emitKeyEvent,
    haveEvent,
    clearKeysEvents,
  };
};

export { useKeysEvents };
