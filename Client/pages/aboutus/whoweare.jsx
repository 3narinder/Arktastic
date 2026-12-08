import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import Image from "next/image";
import { BsStarFill } from "react-icons/bs";
import Link from "next/link";
const whoweare = () => {
  return (
    <main className="-mt-1">
      <MetaComponent canonical="/aboutus/whoweare" title="Who we are">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      <>
        <div className="child-mb-4">
          <div className="relative">
            <div className="h-98 w-full">
              <div className="bg-black rounded-xl opacity-30 w-full h-full absolute" />
              <Image
                src="/assets/whoweare/main-2.jpg"
                height="100%"
                width="100%"
                layout="fill"
                alt="who-we-are"
                objectFit="cover"
              />
            </div>
            <h1
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
text-white font-medium font-serif text-6xl md:text-8xl whitespace-nowrap"
            >
              who we are
            </h1>
          </div>

          <div>
            <section className="c-container">
              <h2 className="text-xl md:text-4xl text-center uppercase tracking-widest mt-2 mb-12 font-serif">
                connecting people through shopping
              </h2>

              <h4 className="text-justify md:text-center mx-auto tracking-wide text-lg capitalize font-light text-zinc-800">
                An Australian Marketplace, We are a Digital Shopping Centre. We
                are working on providing People, digital access to any local
                markets across the continents. We welcome you to the Arktastic
                Network.
              </h4>
            </section>
            <section className="my-16 bg-zinc-50 c-container py-12">
              <h2 className="text-2xl text-center uppercase font-serif my-10">
                Our Goals
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="col-span-1">
                  <Image
                    src="/assets/whoweare/package.jpeg"
                    height={350}
                    width={350}
                    objectFit="cover"
                    alt="who-we-are"
                  />
                </div>
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mx-10">
                  <h4 className="md:w-11/12 leading-10 md:text-xl tracking-wide text-lg capitalize font-light text-zinc-700">
                    Arktastic envisions a 100% sustainable lifestyle and we
                    focus on taking little steps towards doing the right thing.
                    Our distribution facility works with 100% sustainable and
                    compostable packaging🌱. Our future initiatives also focus
                    on inspiring our partners to do the same.
                  </h4>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 mt-6">
                <div className="col-span-1 md:order-2">
                  <Image
                    src="/assets/whoweare/hands-2.jpg"
                    className="border border-red-600"
                    height={350}
                    width={350}
                    objectFit="cover"
                    alt="who-we-are"
                  />
                </div>
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mx-10">
                  <h4 className="md:w-11/12 leading-10 md:text-xl tracking-wide text-lg capitalize font-light text-zinc-700">
                    The Arktastic Digital Shopping Experience brings you
                    International and Local markets under the various Arktastic
                    Stores we have built per category. We work hard to provide
                    the best deals to our customers.
                  </h4>
                </div>
              </div>
            </section>
            {/* <div>
              <h2 className="text-2xl text-center capitalize my-7">our stores</h2>

              <div className="grid grid-cols-2 gap-x-10">
                <a href="/">
                  <Image
                    height={900}
                    objectFit="contain"
                    width={900}
                    src="/assets/whoweare/store2.jpg"
                    alt="lifestyle"
                  />
                </a>
                <a href="/luxury">
                  <Image
                    height={900}
                    objectFit="contain"
                    width={900}
                    src="/assets/whoweare/store1.jpg"
                    alt="luxury"
                  />
                </a>
              </div>

              <h4 className="aboutus__text col-md-9  col-sm-11 mx-auto mt-5 text-center aboutus__title__text p-2 text-lowercase">
                Our platform is divided across our Lifestyle and Luxury store, where we bring for
                you products ranging from Hand-Made Sustainable fashion to High-end Luxury goods.
              </h4>
            </div> */}
            <section className="c-container">
              <h2 className="text-2xl text-center uppercase font-serif py-2">
                Our Seller Solution
              </h2>
              <div className="grid md:grid-cols-3 place-items-center">
                <div className="col-span-2 rounded-md">
                  <Image
                    height={500}
                    width={650}
                    objectFit="contain"
                    src="/assets/whoweare/dash.png"
                    alt="dashboard"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-justify md:text-center mx-auto tracking-wide text-lg capitalize font-light text-zinc-700">
                    For someone who would like to sell on the Arktastic
                    platform, gets access to our Arktastic Dash. It’s built to
                    provide the most easy way to handle your inventory as well
                    as your orders. Click down below to get in touch with us.
                  </h4>
                  <div className="mx-auto flex justify-center">
                    <a href="/joinus" classs="">
                      <button className="btn btn--primary mt-4">join us</button>
                    </a>
                  </div>
                </div>
              </div>
            </section>
            {/* testimony */}
            {/* <section className="my-16 bg-zinc-50 c-container py-12">
              {/* <div className="text-center">
                <h2 className="text-2xl text-center uppercase font-serif mt-10 mb-4 ">
                  see what people say about us
                </h2>
                <div className=" col-span-1 flex flex-col items-center justify-center">
                  {/* <h1 className="uppercase font-medium mb-2 md:mb-4 md:text-lg ">excellent</h1> */}
            {/* <div className="mt-3">
                    <Image
                      height={23}
                      width={150}
                      src="/assets/svg/stars.png"
                      objectFit="contain"
                      quality={98}
                      alt="truststars"
                      className="opacity-75"
                    />
                  </div> */}
            {/* 
                  <h3 className="mt-2 capitalize font-normal">based on our customer reviews</h3>
                  <h4 className="text-zinc-500 my-2 md:text-base text-sm md:text-base capitalize text-center">
                    see some of our happy customer reviews here
                  </h4> */}
            {/* </div>
              </div> */}{" "}
            {/* <div className="mt-8 flex items-center flex-col md:flex-row">
                <div className="mx-4 h-72 w-full mb-4">
                  <div className="bg-white h-full rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
                    <p className="text-font font-light text-base tracking-wide md:h-32">
                      Great range of products! Their customer service members
                      are very friendly and got back to me quick as. Would
                      recommend 😁 Its my fav place to buy my beauty products
                      now.
                    </p>
                    <h4 className="uppercase  mt-4 font-semibold leading-10 tracking-wide">
                      Rebecca Anne
                    </h4>
                    <div className="flex items-center justify-center mx-auto text-center">
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                    </div>
                  </div>
                </div>
                <div className="mx-4 h-72 w-full mb-4">
                  <div className="bg-white h-full rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
                    <p className="text-font font-light text-base tracking-wide md:h-32">
                      Great customer service. The shipping was from Victoria so
                      even with the Christmas delay, it wasn’t so bad. The Asian
                      skincare products were well priced and genuine.
                    </p>
                    <h4 className="uppercase  mt-4 font-semibold leading-10 tracking-wide">
                      Trinh
                    </h4>
                    <div className="flex items-center justify-center mx-auto text-center">
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                    </div>
                  </div>
                </div>
                <div className="mx-4 h-72 w-full mb-4">
                  <div className="bg-white h-full rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
                    <p className="text-font font-light text-base tracking-wide md:h-32">
                      Excellent service. Item I ordered, which I am not able to
                      get it in Australia store. Also received two face masks as
                      gift in the package. Nice touch 💕
                    </p>
                    <h4 className="uppercase  mt-4 font-semibold leading-10 tracking-wide">
                      Shirley Oliver Cheung
                    </h4>
                    <div className="flex items-center justify-center mx-auto text-center">
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                    </div>
                  </div>
                </div>
              </div> */}
            {/* <div className="mx-auto flex items-center justify-center flex-col mt-4">
                <Image
                  src="/assets/trustpilot.png"
                  alt="trustpilot"
                  height={30}
                  width={90}
                  objectFit="contain"
                  quality={98}
                  className="h-6 md:h-7  object-center opacity-75"
                />
                <p className="text-zinc-500 mt-3 font-medium">
                  TrustScore{" "}
                  <span className="text-zinc-700 ">4.8 | 195+ reviews</span>
                </p>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.trustpilot.com/review/arktastic.com"
                  className="btn bg-green-200 text-green-700 py-4 px-6 mx-auto mt-8 font-bold rounded"
                >
                  see all reviews
                </a>
              </div> */}
            {/* </section> */}
            {/* images */}
            <section className="c-container">
              <h2 className="text-2xl text-center uppercase font-serif mt-10 mb-4 ">
                our partnerships
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-7 justify-items-center place-items-center place-content-center mx-auto child-mb-4">
                <Image
                  src="/assets/whoweare/payee7.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee6.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee1.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee8.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee3.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee5.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />

                <Image
                  src="/assets/whoweare/payee2.png"
                  loading="lazy"
                  height={100}
                  width={150}
                  objectFit="contain"
                  alt="payee"
                />
              </div>
            </section>
            <div className="mx-auto flex justify-center mt-6">
              {/* <video width="400" preload="none" poster="/assets/video/thumbnail-1.jpeg" controls>
                            <source src="/assets/video/sample.mp4" type="video/mp4"/>
                          </video>   */}
              <Image
                src="/assets/whoweare/arktastic.jpg"
                alt="Who we are poster"
                height={400}
                width={1000}
              />{" "}
            </div>
            <section className="mt-12 py-8 c-container bg-zinc-50">
              <h2 className="text-2xl text-center uppercase font-serif py-2">
                Our Vision
              </h2>
              <h4 className="md:text-xl tracking-wide text-lg capitalize font-light text-center text-zinc-700">
                Arktastic's Vision is to build a new shopping experience to the
                people giving them virtual access to anything from anywhere. We
                want to connect the world through shopping.
              </h4>
              <Link href="/">
                <button className="shadow-md btn btn--black font-sans mx-auto mt-5">
                  explore arktastic
                </button>
              </Link>
            </section>{" "}
          </div>
        </div>
      </>
    </main>
  );
};

export default whoweare;
