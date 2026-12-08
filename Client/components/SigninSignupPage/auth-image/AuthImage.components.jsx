const AuthImage = () => {
  return (
    <div>
      <div className="hidden md:flex items-center justify-center text-white bg-auth-poster bg-center h-full">
        <div className="bg-black bg-opacity-10 backdrop-filter backdrop-blur-sm w-9/12 md:h-auto py-8 px-4 rounded-md my-auto">
          <div className="m-7 child-mb-2">
            <div className="w-32 h-16 bg-white bg-opacity-10 flex text-center">
              <h2 className="font-normal leading-5 text-lg m-auto uppercase tracking-widest">
                Arktastic network
              </h2>
            </div>
            <h2 className="font-normal my-4 text-2xl">Australian Ecommerce Marketplace</h2>
            <div className="w-16 focus-within:rounded-sm h-1 bg-white bg-opacity-10 flex text-center" />
            <div className="mt-4 child-mb-4">
              <p className="font-light uppercase tracking-wider text-base">
                Connecting The World Of Shopping
              </p>
              <span className="font-light text-base mt-7 font-serif">
                An Australian Marketplace, We are a Digital Shopping Centre. We are working on
                providing People, digital access to any local markets across the continents. We
                wholeheartedly welcome you to the Arktastic Network.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthImage;
