export class EventEmitter {
  private EventList: Map<string, Set<(...args: any) => void>>;

  constructor(events?: string[]) {
    this.EventList = new Map();
    events &&
      events.forEach((event) => {
        this.EventList.set(event, new Set());
      });
  }
  has(event: string) {
    return this.EventList.has(event);
  }
  addEvent(event: string) {
    this.EventList.set(event, new Set());
  }
  removeEvent(event: string) {
    this.EventList.delete(event);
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
  reset() {
    this.EventList.clear();
  }
  emit(event: string, ...args: any) {
    if (!this.EventList.has(event)) return;
    const eventSet = this.EventList.get(event);
    eventSet!.forEach((fn) => {
      fn(...args);
    });
  }
}
