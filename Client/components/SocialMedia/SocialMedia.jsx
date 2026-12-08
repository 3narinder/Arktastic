import Image from "next/image";
import React from "react";

const SocialMedia = () => {
  return (
    <div>
      <section className="c-container mb-16  md:mt-20 mt-12">
        <h2 className="text-2xl text-center uppercase font-serif mb-10 ">
          Follow us
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-2 justify-items-center place-items-center place-content-center mx-auto child-mb-4">
          <a
            rel="noreferrer"
            target="_blank"
            className="cursor-pointer"
            href="https://www.facebook.com/thearktastic/"
          >
            <Image
              src="/assets/social/facebook (1).png"
              loading="lazy"
              height={150}
              width={200}
              objectFit="contain"
              alt="payee"
            />
          </a>

          <a
            rel="noreferrer"
            target="_blank"
            className="cursor-pointer"
            href="https://www.instagram.com/thearktastic/"
          >
            <Image
              src="/assets/social/insta.png"
              loading="lazy"
              height={150}
              width={200}
              objectFit="contain"
              alt="payee"
            />
          </a>

          {/* <a
            rel="noreferrer"
            target="_blank"
            className="cursor-pointer"
            href="https://www.pinterest.com.au/arktastic/"
          >
            <Image
              src="/assets/social/pintsts.png"
              loading="lazy"
              height={150}
              width={200}
              objectFit="contain"
              alt="payee"
            />
          </a>

          <a
            rel="noreferrer"
            target="_blank"
            className="cursor-pointer"
            href="https://twitter.com/ArktasticWorld"
          >
            <Image
              src="/assets/social/twitter-1.png"
              loading="lazy"
              height={150}
              width={200}
              objectFit="contain"
              alt="payee"
            />
          </a> */}
        </div>
      </section>
    </div>
  );
};

export default SocialMedia;
