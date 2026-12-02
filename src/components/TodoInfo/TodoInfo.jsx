import { UserInfo } from '../UserInfo/UserInfo';

export const TodoInfo = ({ todo }) => {
  const isTodoCompleted = todo.completed;

  return (
    <article
      className={`TodoInfo ${isTodoCompleted ? 'TodoInfo--completed' : ''}`}
    >
      <h2 className="TodoInfo__title">{todo.title}</h2>
    
      {todo.user && <UserInfo user={todo.user} />}
    </article>
  );
};
