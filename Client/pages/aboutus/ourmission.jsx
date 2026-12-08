import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const ourmission = () => {
  return (
    <main className="-mt-1">
      <MetaComponent canonical="/aboutus/whoweare" title="Our mission | Arktastic">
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
            <div className="h-72 flex  items-center justify-center w-full bg-sustain-poster bg-contain">
              <div className="bg-black  opacity-20 w-full h-full absolute" />
              <img
                src="/assets/arktastic_logo.png"
                className="h-9 mr-2 z-10  md:mr-8 md:h-20 inline"
                alt="who-we-are"
              />
              <h1
                className="inline mt-3
text-white font-medium font-sans z-10 text-4xl md:text-8xl whitespace-nowrap"
              >
                Arktastic
              </h1>
            </div>
          </div>

          <div className="w-10/12 mx-auto">
            <div>
              <h2 className="text-xl md:text-4xl  text-center font-serif capitalize my-14">
                our mission
              </h2>
            </div>
            <div className="my-12">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <img
                  src="https://lh3.googleusercontent.com/proxy/viRdBc_uK0cyljzo_Y4eQ4Xg1X2IslP4U13qua6a3hytBRI43HdWTd3oRrIwv3QV7gpTKw6mj4Rs5lqzyXsGKOrX7ER_YrnF3w"
                  className="h-80 w-96 col-span-1 object-cover"
                  alt="who-we-are"
                />
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mx-14">
                  <h2 className="text-xl font-medium font-serif">Sustainability </h2>
                  <h3 className="uppercase mt-2 text-green-600">100% Eco Friendly</h3>
                  <h4 className="md:w-9/12 ">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus voluptatem
                    quod dignissimos iure veniam placeat laborum eaque illo tempora omnis unde a
                    nisi praesentium, sint dicta dolorem exercitationem id necessitatibus
                    accusantium temporibus reiciendis cumque in. Rerum dolorem odit molestiae,
                    inventore quibusdam alias! Delectus iusto amet, dolorem alias perferendis libero
                    inventore.
                  </h4>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 mt-8">
                <img
                  src="https://theuniquegroup.com/wp-content/uploads/2020/10/eco_bag.png"
                  className="h-80 w-96 col-span-1 object-cover "
                  alt="who-we-are"
                />
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mx-14">
                  <h2 className="text-xl font-medium font-serif">Eco friendly package </h2>
                  <h3 className="uppercase mt-2 ml-0 text-green-600">100% plastic free</h3>
                  <h4 className="md:w-9/12 ">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque ex iusto vero
                    eveniet nulla obcaecati, harum incidunt voluptatibus cum quia animi ut ducimus
                    maxime quis ullam minus, dolores deserunt veritatis, blanditiis eum sequi
                    molestias pariatur excepturi quod! Fuga nisi tenetur deleniti, cupiditate maxime
                    at nihil amet sed, ipsum tempore temporibus.
                  </h4>
                </div>
              </div>
            </div>
            <div className="my-12">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mr-14">
                  <h2 className="text-xl font-medium font-serif">Sustainability </h2>
                  <h3 className="uppercase mt-2 text-green-600">100% Eco Friendly</h3>
                  <h4 className="md:w-9/12 ">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus voluptatem
                    quod dignissimos iure veniam placeat laborum eaque illo tempora omnis unde a
                    nisi praesentium, sint dicta dolorem exercitationem id necessitatibus
                    accusantium temporibus reiciendis cumque in. Rerum dolorem odit molestiae,
                    inventore quibusdam alias! Delectus iusto amet, dolorem alias perferendis libero
                    inventore.
                  </h4>
                </div>
                <img
                  src="https://lh3.googleusercontent.com/proxy/viRdBc_uK0cyljzo_Y4eQ4Xg1X2IslP4U13qua6a3hytBRI43HdWTd3oRrIwv3QV7gpTKw6mj4Rs5lqzyXsGKOrX7ER_YrnF3w"
                  className="h-80 w-96 col-span-1 object-cover"
                  alt="who-we-are"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 mt-8">
                <div className="col-span-2 child-mb-2 my-6 md:my-auto md:mr-14">
                  <h2 className="text-xl font-medium font-serif">Eco friendly package </h2>
                  <h3 className="uppercase mt-2 ml-0 text-green-600">100% plastic free</h3>
                  <h4 className="md:w-9/12 ">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque ex iusto vero
                    eveniet nulla obcaecati, harum incidunt voluptatibus cum quia animi ut ducimus
                    maxime quis ullam minus, dolores deserunt veritatis, blanditiis eum sequi
                    molestias pariatur excepturi quod! Fuga nisi tenetur deleniti, cupiditate maxime
                    at nihil amet sed, ipsum tempore temporibus.
                  </h4>
                </div>
                <img
                  src="https://theuniquegroup.com/wp-content/uploads/2020/10/eco_bag.png"
                  className="h-80 w-96 col-span-1 object-cover "
                  alt="who-we-are"
                />
              </div>
            </div>
            {/* <div className="mx-auto flex justify-center md:my-28">
                <video
                  width="1000"
                  height="400"
                  preload="none"
                  poster="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS9JqBrxJXUt1BBYiscX6AXRXmWQySJTe-9g&usqp=CAU"
                  controls
                >
                  <source src="/assets/video/sample.mp4" type="video/mp4" />
                </video>
              </div> */}
          </div>
        </div>
      </>
    </main>
  );
};

export default ourmission;
