import { ReactNode } from "react";

// Minimal test double for react-dnd: renders children directly and provides
// no-op drag/drop hooks, since our component + integration tests exercise
// business logic (favorites, filters, store wiring) rather than native HTML5
// drag-and-drop, which jsdom cannot simulate anyway.
export function DndProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useDrag() {
  return [{ isDragging: false }, () => {}, () => {}] as const;
}

export function useDrop() {
  return [{ isOver: false }, () => {}] as const;
}
