import { TodoInfo } from "../TodoInfo/TodoInfo";

// Add the required props
export const TodoList = ({ todos }) => (
  <section className="TodoList">
    {todos.map(todoDaVez => (
      <TodoInfo todo={todoDaVez} key={todoDaVez.id} />
    ))}
  </section>
);
