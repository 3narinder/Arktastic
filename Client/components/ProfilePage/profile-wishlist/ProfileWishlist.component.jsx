import Spinner from "../../Layout/Spinner/Spinner";

import { IoCloseSharp } from "react-icons/io5";
import Image from "next/image";

const ProfileWishlist = ({ settings, profile, getLoading, handleRemoveBtn }) => {
  return (
    <>
      {settings === "wishlist" && (
        <div className="profile-wishlist">
          <div className="mt-3">
            <div className="capitalize text-lg my-4 tracking-wider">wishlist</div>
            <hr className="my-4" />
          </div>
          <div className="orderslist mt-3">
            <div className="flex flex-col md:flex-row">
              {getLoading ? (
                <Spinner />
              ) : (
                <div className="w-auto relative grid grid-cols-2 md:grid-cols-4 gap-8">
                  <>
                    {profile !== undefined && profile.wishlist?.length > 0 ? (
                      profile.wishlist.map((product) => (
                        // <Card singleProduct={product} />
                        <div className="relative" key={product._id}>
                          <IoCloseSharp
                            className="absolute right-2 z-10 top-2 l  bg-red-50 text-red-400 cursor-pointer"
                            onClick={() => handleRemoveBtn(product._id)}
                            size={20}
                          />
                          <a href={`/details/${product.slug}`}>
                            <Image
                              height={600}
                              width={400}
                              priority
                              src={product.images[0] && product.images[0].url}
                              alt={product.name}
                            />

                            <div className="md:text-base text-sm mt-2">
                              <h5 className="text-zinc-500">{product.brand}</h5>
                              <h4>{product.name}</h4>
                              <h4 className="font-medium">${product.price}</h4>
                            </div>
                          </a>
                        </div>
                      ))
                    ) : (
                      <div className="col-lg-12">
                        <h1 className="para text-center">Wishlist is Empty</h1>
                      </div>
                    )}
                  </>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileWishlist;
