import TodoApp from "../../components/merchant/Apps/TodoApp/TodoApp";
import Back from "../../components/reusable/Back/Back";

const TodoScreen = () => {
  return (
    <>
      <main>
        <Back to="/" />
        <TodoApp />
      </main>
    </>
  );
};

export default TodoScreen;
