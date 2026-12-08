import { SimpleInputField } from "../../../../reusable/InputField/InputField";
import MyModal from "../../../../reusable/reuseableComponents/MyModal";

const ModalCategory = ({ isOpen, setIsOpen, handler, input, children, splitter }) => {
  let { setvalue, value, name, label } = input;
  return (
    <div>
      <MyModal isOpen={isOpen} setIsOpen={setIsOpen}>
        <div>
          <div className="mb-2">
            <SimpleInputField
              name={name}
              label={label}
              onChange={(e) => setvalue(e.target.value.split(" ").join(splitter ? splitter : ""))}
              value={value}
            />
          </div>
          {children}
          <button onClick={handler} className="btn--primary mt-3">
            Submit
          </button>
        </div>
      </MyModal>
    </div>
  );
};

export default ModalCategory;
