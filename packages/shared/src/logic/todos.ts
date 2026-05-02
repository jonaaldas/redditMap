export type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
};

export type ListTodosResponse = { todos: Todo[] };
export type TodoResponse = { todo: Todo };
export type DeleteTodoResponse = { ok: true };

export const MAX_TODO_LENGTH = 280;

export class TodoValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TodoValidationError';
  }
}

export function makeTodo(text: string): Todo {
  const trimmed = (text ?? '').trim();
  if (!trimmed) throw new TodoValidationError('text is required');
  if (trimmed.length > MAX_TODO_LENGTH) {
    throw new TodoValidationError(`text too long (max ${MAX_TODO_LENGTH})`);
  }
  return {
    id: globalThis.crypto.randomUUID(),
    text: trimmed,
    done: false,
    createdAt: Date.now(),
  };
}

// Mutating list operations — caller owns persistence.
export function addToList(list: Todo[], text: string): Todo {
  const todo = makeTodo(text);
  list.push(todo);
  return todo;
}

export function toggleInList(list: Todo[], id: string): Todo | null {
  const i = list.findIndex((t) => t.id === id);
  if (i < 0) return null;
  list[i] = { ...list[i]!, done: !list[i]!.done };
  return list[i]!;
}

export function removeFromList(list: Todo[], id: string): boolean {
  const i = list.findIndex((t) => t.id === id);
  if (i < 0) return false;
  list.splice(i, 1);
  return true;
}
