import { SimpleInputField } from "../../../../reusable/InputField/InputField";

const OrdersReadEditComponent = ({
  singleOrder,
  updateFields,
  setupdateFields,
  setuploadMode,
  updateHandler,
  onFileChange,
  onFileUpload,
  uploadMode,
}) => {
  const updateFieldHandler = (e) => {
    setupdateFields({
      ...updateFields,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <>
      <div className="flex my-4">
        <div className="w-1/2 mx-3">
          <SimpleInputField
            label="Delivery Cost"
            value={updateFields.deliveryCost}
            name="deliveryCost"
            onChange={updateFieldHandler}
          />
          {singleOrder?.deliveryLabelUrl && (
            <>
              <SimpleInputField
                label="Label Url"
                value={updateFields.deliveryLabelUrl}
                name="deliveryLabelUrl"
                onChange={updateFieldHandler}
                readOnly={true}
              />

              <button className="btn--simple" onClick={() => setuploadMode(true)} href="#!">
                Upload new
              </button>
            </>
          )}
          {uploadMode && (
            <>
              <br />
              <input type="file" onChange={onFileChange} />
              <br />
              <button className="btn--simple mt-2" onClick={onFileUpload}>
                Upload
              </button>
              <br />
              {updateFields.deliveryLabelUrl && (
                <a onClick={() => setuploadMode(false)} href="#!">
                  Hide
                </a>
              )}
            </>
          )}
          <SimpleInputField
            label="Delivery Order Url"
            name="deliveryOrderUrl"
            value={updateFields.deliveryOrderUrl}
            onChange={updateFieldHandler}
          />
        </div>
        <div className="w-1/2 mx-3">
          <SimpleInputField
            name="trackingNumber"
            label="Tracking Number"
            value={updateFields.trackingNumber}
            onChange={updateFieldHandler}
          />
          <SimpleInputField
            name="trackingUrl"
            label="Tracking Url"
            value={updateFields.trackingUrl}
            onChange={updateFieldHandler}
          />
          <SimpleInputField
            name="deliveryReference"
            label="Tracking Reference"
            value={updateFields.deliveryReference}
            onChange={updateFieldHandler}
          />
        </div>
      </div>
      <div className="mt-2">
        <button onClick={updateHandler} className="btn--primary mr-2">
          Update Order
        </button>
      </div>
    </>
  );
};

export default OrdersReadEditComponent;
