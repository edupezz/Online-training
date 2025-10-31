export class EventEmitter {
  private EventList: Map<string, Set<(...args: any) => void>>;

  constructor(events: string[]) {
    this.EventList = new Map();
    events.forEach((event) => {
      this.EventList.set(event, new Set());
    });
  }
  subscribe(event: string, fn: (...args: any) => void) {
    if (!this.EventList.has(event)) throw Error("Event not registred");
    const eventSet = this.EventList.get(event);
    eventSet!.add(fn);
    return () => {
      eventSet?.delete(fn);
    };
  }
  unsubscribe(event: string, fn: (...args: any) => void) {
    if (!this.EventList.has(event)) throw Error("Event not registred");
    const eventSet = this.EventList.get(event);
    if (eventSet?.has(fn)) {
      eventSet.delete(fn);
    }
  }
  clear(event: string) {
    if (!this.EventList.has(event)) throw Error("Event not registred");
    const eventSet = this.EventList.get(event);
    eventSet!.clear();
  }
  emit(event: string, ...args: any) {
    if (!this.EventList.has(event)) throw Error("Event not registred");
    const eventSet = this.EventList.get(event);
    eventSet!.forEach((fn) => {
      fn(...args);
    });
  }
}
