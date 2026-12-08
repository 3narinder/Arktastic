import { ErrorMessage, Field, useField } from "formik";
import { BiChevronDown } from "react-icons/bi";
export const SimpleInputField = ({ label, ...props }) => {
  return (
    <div className="w-full mb-4">
      {label && (
        <label className="form-label" htmlFor={props.name}>
          {label}
        </label>
      )}
      {props?.absolute ? (
        <div>
          <div className="relative">
            {props.absolute && (
              <p className="form-abs md:text-base text-sm text-zinc-500">{props.absolute}</p>
            )}
            <input
              className={`form-input ${props.error && "is-invalid"} ${
                props?.value?.length > 1 && "active"
              }`}
              style={{ paddingLeft: 35 }}
              {...props}
              autoComplete="off"
            />
          </div>
        </div>
      ) : (
        <input
          className={`form-input  ${props.error && "is-invalid"} ${
            props?.value?.length > 1 && "active"
          }`}
          {...props}
          autoComplete="off"
        />
      )}

      {props.error && (
        <div className="text-red-400 md:text-base text-sm lowercase">{props.error}</div>
      )}
    </div>
  );
};

export const InputField = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div className="w-full mb-4">
      <label className="form-label" htmlFor={field.name}>
        {label}
      </label>
      <div className="form-relative relative">
        {props?.absolute?.length > 0 && (
          <p className="form-absolute absolute md:text-base text-sm mt-3 text-zinc-500 ml-2 ">
            {props.absolute}
          </p>
        )}
        <input
          className={`form-input  ${meta.touched && meta.error && "is-invalid"}`}
          {...field}
          {...props}
          autoComplete="off"
          style={{ paddingLeft: props.absolute && "35px" }}
        />
        <ErrorMessage
          component="div"
          name={field.name}
          className="text-red-400 md:text-base text-sm"
        />
      </div>
    </div>
  );
};

export const SelectField = ({ children, label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div className="mb-4">
      <div className="relative">
        <label className="form-label whitespace-nowrap" htmlFor={field.name}>
          {label}
        </label>

        <Field
          name="brand"
          as="select"
          {...field}
          {...props}
          className={`form-input-select ${
            meta.touched && meta.error && "border-solid border border-red-300"
          }`}
        >
          {children}
        </Field>
        {/* <span className="absolute dropdown">
          <BiChevronDown size={12} />
        </span> */}
      </div>
      <ErrorMessage component="div" name={field.name} className="text-red-400 md:text-sm text-xs" />
    </div>
  );
};
