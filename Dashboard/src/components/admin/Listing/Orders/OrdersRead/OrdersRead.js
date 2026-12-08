import { useEffect, useState, lazy } from "react";
// redux
import { useDispatch, useSelector } from "react-redux";

import {
  orderReadMerchant,
  changeOrderStatus,
  updateOrder,
} from "../../../../../redux/orders/ordersActions";

// loader
import Loader from "../../../../Layout/Loader";
import { uploadPdf } from "../../../../../redux/image/imageActions";

// Components to load
// const SelectOption = lazy(() => import("../../../../reuseablefields/SelectOption"));
const MyModal = lazy(() =>
  import("../../../../reusable/reuseableComponents/MyModal")
);
const OrderDetailsComponent = lazy(() =>
  import("../../../../reusable/OrderDetailsComponent/OrderDetailsComponent")
);
const OrdersReadEditComponent = lazy(() => import("./OrdersReadEditComponent"));

const OrdersRead = ({ oid }) => {
  // Hooks
  const dispatch = useDispatch();

  // state
  const [cardTrigger, setcardTrigger] = useState(false);
  const [task, settask] = useState("");
  const [editMode, seteditMode] = useState(false);
  const [uploadMode, setuploadMode] = useState(false);

  const [statusList] = useState([
    "Shipment Booked",
    "Dispatched",
    "On its way",
    "Cancelled",
    "Delivered",
  ]);

  // upload
  const [selectedFile, setselectedFile] = useState(null);

  // Selector
  const orderList = useSelector((state) => state.orderList);
  const { error, loading, singleOrder } = orderList;

  const [processingStatus, setprocessingStatus] = useState(null);

  // data
  let [updateFields, setupdateFields] = useState({
    deliveryCost: "",
    deliveryLabelUrl: "",
    deliveryOrderUrl: "",
    deliveryReference: "",
    trackingNumber: "",
    trackingUrl: "",
  });
  //status tracker

  const imageState = useSelector((state) => state.imageState);
  const { pdfOut } = imageState;
  useEffect(() => {
    dispatch(orderReadMerchant(oid));
  }, [dispatch]);

  const openCard = (open, task) => {
    setcardTrigger(open);
    settask(task);
  };

  const changeStatusHandler = () => {
    dispatch(changeOrderStatus(oid, { status: selected }));
  };
  // LIST COMPONENT
  const [selected, setSelected] = useState(singleOrder?.orderStatus);

  const updateHandler = () => {
    let body = {};
    updateFields?.deliveryCost &&
      (body.deliveryCost = updateFields.deliveryCost);
    body.deliveryLabelUrl = pdfOut;
    updateFields?.deliveryOrderUrl &&
      (body.deliveryOrderUrl = updateFields.deliveryOrderUrl);
    updateFields?.deliveryReference &&
      (body.deliveryReference = updateFields.deliveryReference);
    updateFields?.trackingNumber &&
      (body.trackingNumber = updateFields.trackingNumber);
    updateFields?.trackingUrl && (body.trackingUrl = updateFields.trackingUrl);

    dispatch(updateOrder(oid, body));
    singleOrder &&
      singleOrder?.orderStatus === "Ready to Process" &&
      dispatch(changeOrderStatus(oid, "Shipment Booked"));
    setcardTrigger(false);
    settask("");
    seteditMode(false);
  };
  const editModeSwitch = () => {
    // seteditMode(!editMode);
    setupdateFields({
      ...updateFields,
      ["deliveryCost"]: singleOrder?.deliveryCost,
      ["deliveryLabelUrl"]: singleOrder?.deliveryLabelUrl,
      ["deliveryOrderUrl"]: singleOrder?.deliveryOrderUrl,
      ["deliveryReference"]: singleOrder?.deliveryReference,
      ["trackingNumber"]: singleOrder?.trackingNumber,
      ["trackingUrl"]: singleOrder?.trackingUrl,
    });

    setuploadMode(!singleOrder?.deliveryLabelUrl);
  };

  // On file select (from the pop up)
  const onFileChange = (event) => {
    // Update the state
    // this.setState({ selectedFile: event.target.files[0] });
    setselectedFile(event.target.files[0]);
  };
  function getBase64(file, cb) {
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function () {
      cb(reader.result);
    };
    reader.onerror = function (error) {
      console.log("Error: ", error);
    };
  }
  // On file upload (click the upload button)
  const onFileUpload = () => {
    if (selectedFile) {
      getBase64(selectedFile, (result) => {
        dispatch(uploadPdf(result));
      });
    }
  };

  const handleEdit = () => {
    openCard(true, "full");
    seteditMode(true);
    editModeSwitch();
  };

  const handleProcessingStatusChange = (val) => {
    setprocessingStatus(val);
    dispatch(changeOrderStatus(oid, { processingStatus: val }));
  };

  const handleStatusChange = () => {
    if (
      !singleOrder?.trackingNumber &&
      !singleOrder?.trackingUrl &&
      !singleOrder?.deliveryLabelUrl
    ) {
      alert("please fill tracking details first");
    } else {
      changeStatusHandler();
      seteditMode(false);
    }
  };

  return (
    <section className="pb-80 relative min-h-screen">
      {loading && <Loader />}
      {!loading && (
        <OrderDetailsComponent
          singleOrder={singleOrder}
          handleEdit={handleEdit}
          handleStatusChange={handleStatusChange}
          statusList={statusList}
          selected={selected}
          setSelected={setSelected}
          processingStatus={processingStatus}
          handleProcessingStatusChange={handleProcessingStatusChange}
        />
      )}

      <MyModal
        title={`Update Order #${singleOrder?.invoiceID}`}
        isOpen={cardTrigger}
        setIsOpen={setcardTrigger}
      >
        <OrdersReadEditComponent
          singleOrder={singleOrder}
          updateFields={updateFields}
          setupdateFields={setupdateFields}
          updateHandler={updateHandler}
          onFileChange={onFileChange}
          onFileUpload={onFileUpload}
          uploadMode={uploadMode}
        />
      </MyModal>
    </section>
  );
};

export default OrdersRead;
