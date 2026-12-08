import MyCheckbox from "../../../reusable/reuseableComponents/MyCheckbox";

const ImageManager = () => {
  return (
    <>
      <div className="py-4 border-b border-solid border-gray-100">
        <h4 className="text-xl">Manage your gallery</h4>
        <p className="text-zinc-500">Upload your images &amp; manage them for your products.</p>

        <div className="flex items-center justify-center w-full h-60 border-dashed border border-blue-400 rounded-2xl py-20 px-8 mt-6">
          <h2 className="text-zinc-600 text-2xl">Drag or Click to Upload</h2>
        </div>
      </div>
      <div className="py-4 border-b border-solid border-gray-100 rounded">
        <div className="border-solid border border-gray-100 flex items-center justify-between py-2 px-4 mb-3">
          <div className="w-20 h-20 ml-2 mr-6 rounded-2xl">
            <img
              src="https://unsplash.com/photos/u8Aht0D0fuc/download?force=true&w=640"
              className="w-20 h-20 rounded-xl"
              alt=""
            />
          </div>
          <div className="ml-2">
            <h4>Photo-xl-unsplash u8Aht0D0fuc-asfhsuaf.jpg</h4>
          </div>
          <div className="ml-2">
            <h4>
              1130 <b>KB</b>
            </h4>
          </div>
          <div className="ml-2">
            <a href="#" className="text-blue-500 underline text-sm">
              link
            </a>
          </div>
        </div>
        <div className="border-solid border border-gray-100 flex items-center justify-between py-2 px-4 mb-3">
          <div className="w-20 h-20 ml-2 mr-6 rounded-2xl">
            <img
              src="https://unsplash.com/photos/u8Aht0D0fuc/download?force=true&w=640"
              className="w-20 h-20 rounded-xl"
              alt=""
            />
          </div>
          <div className="ml-2">
            <h4>Photo-xl-unsplash u8Aht0D0fuc-asfhsuaf.jpg</h4>
          </div>
          <div className="ml-2">
            <h4>
              1130 <b>KB</b>
            </h4>
          </div>
          <div className="ml-2">
            <a href="#" className="text-blue-500 underline text-sm">
              link
            </a>
          </div>
        </div>

        <div className="border-solid border border-gray-100 flex items-center justify-between py-2 px-4 mb-3">
          <div className="w-20 h-20 ml-2 mr-6 rounded-2xl">
            <img
              src="https://unsplash.com/photos/u8Aht0D0fuc/download?force=true&w=640"
              className="w-20 h-20 rounded-xl"
              alt=""
            />
          </div>
          <div className="ml-2">
            <h4>Photo-xl-unsplash u8Aht0D0fuc-asfhsuaf.jpg</h4>
          </div>
          <div className="ml-2">
            <h4>
              1130 <b>KB</b>
            </h4>
          </div>
          <div className="ml-2">
            <a href="#" className="text-blue-500 underline text-sm">
              link
            </a>
          </div>
        </div>

        <div className="border-solid border border-gray-100 flex items-center justify-between py-2 px-4 mb-3">
          <div className="w-20 h-20 ml-2 mr-6 rounded-2xl">
            <img
              src="https://unsplash.com/photos/u8Aht0D0fuc/download?force=true&w=640"
              className="w-20 h-20 rounded-xl"
              alt=""
            />
          </div>
          <div className="ml-2">
            <h4>Photo-xl-unsplash u8Aht0D0fuc-asfhsuaf.jpg</h4>
          </div>
          <div className="ml-2">
            <h4>
              1130 <b>KB</b>
            </h4>
          </div>
          <div className="ml-2">
            <a href="#" className="text-blue-500 underline text-sm">
              link
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImageManager;
