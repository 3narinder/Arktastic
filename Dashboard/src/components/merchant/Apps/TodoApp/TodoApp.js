import { useEffect, useState } from "react";
import { FiX, FiCheck } from "react-icons/fi";
import { SimpleInputField } from "../../../reusable/InputField/InputField";
const TodoApp = () => {
  const isData = JSON.parse(localStorage.getItem("todo"));
  const [data, setdata] = useState(isData ? isData : []);
  const [text, settext] = useState("");

  const addTodoHandler = (e) => {
    e.preventDefault();
    let copy = [...data];
    copy = [...copy, { todo: text, complete: false }];
    setdata(copy);
    settext("");
  };

  //saving data to localStorage
  useEffect(() => {
    window.localStorage.setItem("todo", JSON.stringify(data));
  }, [data]);

  const completeHandler = (index) => {
    let mapped = data.map((task, ind) => {
      return index === ind ? { ...task, complete: !task.complete } : { ...task };
    });
    setdata(mapped);
  };

  const removeHandler = (index) => {
    // const cleaned = data.splice(indexx,1)

    let cleaned = data.filter((x, ind) => ind !== index);
    setdata(cleaned);
  };

  return (
    <div className="py-10 px-20">
      <form onSubmit={addTodoHandler}>
        <SimpleInputField
          value={text}
          onChange={(e) => settext(e.target.value)}
          type="text"
          required
          placeholder="Add a todo here"
        />

        <div className="mt-4 flex justify-center">
          <button type="submit" className="btn--simple">
            Add to Todo
          </button>
        </div>
      </form>
      <div className="mt-8">
        <h4 className="text-xl uppercase mb-4">To-Do List</h4>

        <ul>
          {data?.length < 1 ? (
            <h3>Your Todo List is Empty</h3>
          ) : (
            data?.map((item, index) => (
              <li
                className={`bg-zinc-50 rounded-md py-6 px-10 flex justify-between mb-4 ${
                  item.complete && "line-through"
                }`}
                key={index}
                // onClick={() => completeHandler(index)}
              >
                <h4 className="text-xl uppercase font-light">{item.todo}</h4>{" "}
                <div className="flex items-center">
                  <span
                    className="flex items-center cursor-pointer mr-8"
                    onClick={() => removeHandler(index)}
                  >
                    <FiX size={24} />
                  </span>
                  <span
                    className="flex items-center cursor-pointer justify-center"
                    onClick={() => completeHandler(index)}
                  >
                    <FiCheck size={24} />
                  </span>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default TodoApp;
