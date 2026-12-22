import { UserInfo } from '../UserInfo';

export const TodoInfo = ({ todo }) => {
  const { title, completed, user } = todo;

  let className = 'TodoInfo';

  if (completed) {
    className += ' TodoInfo--completed';
  }

  return (
    <article className={className}>
      <h2 className="TodoInfo__title">{title}</h2>

      {user && <UserInfo user={user} />}
    </article>
  );
};
