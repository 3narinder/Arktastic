import { useState } from "react";
import _ from "lodash";
import { useDispatch } from "react-redux";
import { removeImage, uploadPagesImage } from "../../../redux/image/imageActions";
import "react-circular-progressbar/dist/styles.css";
import Compressor from "compressorjs";
import { BiPlus, BiX } from "react-icons/bi";

const FnImageUpload = ({ images, setimages, setFiles, disabled }) => {
  const dispatch = useDispatch();

  const [progress, setProgress] = useState(0);
  const [preview, setpreview] = useState([]);
  const [sizeError, setsizeError] = useState("");
  const maxSize = 2 * 1024 * 1024; // for 1MB

  const fileOptions = {
    onUploadProgress: (progressEvent) => {
      const { loaded, total } = progressEvent;
      const percentage = Math.floor(((loaded / 1000) * 100) / (total / 1000));
      setProgress(percentage);
      console.log(percentage);
    },
  };
  const imageRemoveHandler = (public_id) => {
    return setimages([]);

    // dispatch(removeImage(public_id));
    // let filtered = images.filter((img) => img.public_id !== public_id);
    // setimages(filtered);
  };

  const addFiles = async (e) => {
    let totalsize = 0;
    setProgress(0);
    setFiles(e.target.files);
    const formData = new FormData();
    if (e.target.files) {
      for (var i = 0; i < e.target.files.length; i++) {
        console.log(e.target.files[i]);

        new Compressor(e.target.files[i], {
          quality: 0.95,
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
            console.log("COPY=>", copy);
            setimages(copy);
          },
        });
      }
    }
  };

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

      <div className="img-upload">
        {images.length > 0 ? (
          images?.map((image, index) => {
            return (
              <div
                key={index}
                className="w-full block relative overflow-hidden"
                onClick={(e) => addFiles(e)}
              >
                <div className="top-0 right-0 flex items-center justify-between group overflow-hidden rounded">
                  <div
                    onClick={() => imageRemoveHandler(image?.public_id)}
                    className="absolute cursor-pointer -top-6 right-3 bg-zinc-800 w-6 h-6 flex items-center justify-center rounded-full text-white group-hover:top-2 transition-all"
                  >
                    <BiX />
                  </div>
                  <img src={image?.url} alt="" />
                </div>
              </div>
            );
          })
        ) : (
          <label className="relative rounded overflow-hidden" htmlFor="file">
            <div className="w-full h-auto text-center cursor-pointer">
              <input
                style={{ opacity: 0, width: "100%", height: "100%", position: "absolute" }}
                type="file"
                id="file"
                onChange={(e) => addFiles(e)}
                multiple
              />
              <div className="w-full h-48 border border-solid border-zinc-100 rounded flex items-center justify-center flex-col">
                <div className="bg-zinc-400 shadow-lg shadow-zinc-200 w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-all">
                  <BiPlus className="cursor-pointer" color="#fff" />
                </div>
                <div className="text-zinc-500 text-sm">Add Image</div>
              </div>
            </div>
          </label>
        )}
      </div>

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
export default FnImageUpload;
