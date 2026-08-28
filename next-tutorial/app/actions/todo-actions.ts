'use server';

var TODOS: string[] = ['할 일 1', '할 일 2', '할 일 3'];

export async function getTodos() {
  return TODOS;
}

export async function createTodo(data: string) {
  // sleep 1
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  TODOS.push(data);
  return TODOS;
}