import { useState } from "react";
import isEmpty from "lodash/isEmpty";
import { useDispatch } from "react-redux";
import { removeImage, uploadPagesImage } from "../../../redux/image/imageActions";
import "react-circular-progressbar/dist/styles.css";
import Compressor from "compressorjs";
import { BiPlus, BiX } from "react-icons/bi";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const FnSliderImagesUpload = ({ images, setimages, setFiles, disabled }) => {
  const dispatch = useDispatch();

  const [progress, setProgress] = useState(0);
  const [preview, setpreview] = useState([]);
  const [arr, setarr] = useState([
    { in: 0, id: "1111" },
    { in: 1, id: "1112" },
    { in: 2, id: "1113" },
    { in: 3, id: "1114" },
    { in: 4, id: "1115" },
    { in: 5, id: "1116" },
    { in: 6, id: "1117" },
    { in: 7, id: "1118" },
    { in: 8, id: "1119" },
    { in: 9, id: "1120" },
  ]);
  const [sizeError, setsizeError] = useState("");
  const maxSize = 2 * 1024 * 1024; // for 1MB

  const fileOptions = {
    onUploadProgress: (progressEvent) => {
      const { loaded, total } = progressEvent;
      const percentage = Math.floor(((loaded / 1000) * 100) / (total / 1000));
      setProgress(percentage);
    },
  };
  const imageRemoveHandler = (public_id) => {
    dispatch(removeImage(public_id));
    let filtered = images.filter((img) => img.public_id !== public_id);
    setimages(filtered);
  };

  const addFiles = async (e) => {
    let totalsize = 0;
    setProgress(0);
    setFiles(e.target.files);
    const formData = new FormData();
    if (e.target.files) {
      for (var i = 0; i < e.target.files.length; i++) {
        new Compressor(e.target.files[i], {
          quality: 0.9,
          maxHeight: 1440,
          success: async (compressedResult) => {
            preview.push(URL.createObjectURL(compressedResult));

            formData.append("photos", compressedResult);
            totalsize += compressedResult.size;
            if (totalsize >= maxSize) {
              setsizeError("selected images size exceeds 1mb");
              e.target.value = "";
              return;
            } else if (!compressedResult.name.match(/\.(jpg|jpeg|png|webp)$/)) {
              setsizeError("Invalid image please upload JPG JPEG PNG GIF only");
              e.target.value = "";
              return;
            } else {
              setsizeError("");
            }
            let data = await uploadPagesImage(formData, fileOptions);
            setFiles([]);
            e.target.value = "";
            let copy = images.concat(data);

            setimages(copy);
          },
        });
      }
    }
  };

  function handleOnDragEnd(result) {
    if (!result.destination) return;

    const items = Array.from(images);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setimages(items);
  }

  return (
    <section className={`relative w-full mb-2 ${disabled && "pointer-events-none"}`}>
      {sizeError.length > 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white bg-opacity-95 z-30 flex justify-center items-center">
          <h4 className="__600 uppercase">
            {sizeError}{" "}
            <span
              onClick={() => setsizeError("")}
              className="cursor"
              style={{
                fontSize: "0.8rem",
                background: "#ddd",
                padding: "1px 6px",
                borderRadius: "20px",
              }}
            >
              x
            </span>
          </h4>
        </div>
      )}

      {progress > 0 && progress <= 98 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white bg-opacity-95 z-30">
          <div className="my-0 mx-auto w-20 font-bold">Uploading</div>
        </div>
      )}
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="list">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {arr.map((el, index) => (
                <Draggable key={el.id} draggableId={el.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      {images && !isEmpty(images[el.in]) ? (
                        <div
                          key={el.id}
                          className="w-full block  relative overflow-hidden mb-1"
                          onClick={(e) => addFiles(e)}
                        >
                          <div className="top-0 right-0 flex items-center justify-between group overflow-hidden">
                            <div
                              onClick={() => imageRemoveHandler(images[el.in]?.public_id)}
                              className="absolute cursor-pointer -top-6 right-3 bg-zinc-800 w-6 h-6 flex items-center justify-center rounded-full text-white group-hover:top-2 transition-all"
                            >
                              <BiX />
                            </div>
                            <img src={images[el.in]?.url} alt="" />
                          </div>
                        </div>
                      ) : (
                        <label className="relative rounded overflow-hidden" htmlFor="file">
                          <div className="w-full h-auto text-center cursor-pointer mb-1">
                            <input
                              style={{
                                opacity: 0,
                                width: "100%",
                                height: "100%",
                                position: "absolute",
                              }}
                              type="file"
                              id="file"
                              onChange={(e) => addFiles(e)}
                            />
                            <div className="w-full h-32 border border-solid border-zinc-100 rounded flex items-center justify-center flex-col">
                              <div className="bg-zinc-400 shadow-lg shadow-zinc-200 w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-all">
                                <BiPlus color="#fff" />
                              </div>
                              <div className="text-zinc-500 text-sm">Add Image</div>
                            </div>
                          </div>
                        </label>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      {/* )} */}
      {/* {images?.length < (single ? 1 : 10) && (
        <label style={{ position: "relative" }} htmlFor="file">
          <div className="border-dashed border border-gray-300 py-4 text-center cursor-pointer">
            <input
              style={{ opacity: 0, width: "100%", height: "100%", position: "absolute" }}
              type="file"
              id="file"
              onChange={(e) => addFiles(e)}
              multiple
            />
            <p className="text-xs text-zinc-500">click to select {single ? "image" : "images"}</p>
          </div>
        </label>
      )} */}
    </section>
  );
};
export default FnSliderImagesUpload;
