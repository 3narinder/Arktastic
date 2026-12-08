const Joinus = () => {
  return (
    <main className="-mt-1">
      <div className="leading-normal tracking-normal text-white gradient">
        <div className="pt-24">
          <div className="container px-3 mx-auto flex flex-wrap flex-col md:flex-row items-center">
            <div className="flex flex-col w-full md:w-2/5 justify-center items-start text-center md:text-left">
              <p className="uppercase tracking-widest opacity-60 w-full">Arktastic MarketPlace</p>
              <h1 className="my-4 text-5xl font-normal leading-tight">Become a Arktastic Seller</h1>
              <p className="leading-normal font-light opacity-60 text-2xl mb-8">
                Everything you need to know about selling on Arktastic, in one place.{" "}
              </p>
              <button className="mx-auto lg:mx-0 btn btn--ternary bg-white text-zinc-800 font-bold rounded-sm my-6 py-3 px-14 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
                Subscribe
              </button>
            </div>

            {/* <div className="w-full md:w-3/5 py-6 text-center">
              <img className="w-full md:w-4/5 z-50" src="hero.png" />
            </div> */}
          </div>
        </div>
        <div className="relative -mt-12 lg:-mt-24">
          <img src="/assets/svg/joinus-1.svg" />
        </div>

        <section className="bg-white">
          <div className="w-11/12 container flex flex-col px-6 py-10 mx-auto space-y-6 lg:h-128 lg:py-16 lg:flex-row lg:items-center">
            <div className="w-full lg:w-1/2">
              <div className="lg:max-w-lg">
                <h1 className="text-2xl font-medium tracking-wide text-zinc-800 dark:text-white lg:text-3xl mb-6">
                  Find your premium new glasses exported from US
                </h1>
                <p className="mt-2 text-zinc-600 dark:text-zinc-300">
                  We work with the best remunated glasses dealers in US to find your new glasses.
                </p>
                <div className="grid gap-6 mt-8 sm:grid-cols-2">
                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">Premium selection</span>
                  </div>

                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">Insurance</span>
                  </div>

                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">All legal documents</span>
                  </div>

                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">From US glasses dealers</span>
                  </div>

                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">Payment Security</span>
                  </div>

                  <div className="flex items-center text-zinc-800 -px-3 dark:text-zinc-200">
                    <svg
                      className="w-5 h-5 mx-3"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="mx-3">Fast shipping (+ Express)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center w-full h-96 lg:w-1/2">
              <img
                className="object-cover w-full h-full max-w-2xl rounded-md"
                src="/assets/joinus/1.jpg"
                alt="glasses photo"
              />
            </div>
          </div>
        </section>
        <section className="bg-white border-b py-8">
          <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              <div className="grid gap-6 md:grid-cols-2 md:col-span-2 lg:col-span-3">
                <div className="rounded lg:p-5 lg:transition lg:duration-300 bg-indigo-50">
                  <div className="flex items-center mb-1">
                    <span className="flex items-center justify-center w-4 h-4 mr-2 md:text-sm text-xs font-medium text-white rounded bg-green-400">
                      1
                    </span>
                    <p className="text-lg font-semibold  sm:text-base">Read the recipe</p>
                  </div>
                  <p className="md:text-base text-sm text-zinc-900">
                    Take a good look at the recipe. Don’t just skim it; read it through from start
                    to finish. As you read, visualize doing the steps which will help when you’re
                    prepping.
                  </p>
                </div>
                <div className="rounded lg:p-5 lg:transition lg:duration-300 lg:hover:bg-teal-50">
                  <div className="flex items-center mb-1">
                    <span className="flex items-center justify-center w-4 h-4 mr-2 md:text-sm text-xs font-medium text-teal-900 rounded bg-green-400">
                      2
                    </span>
                    <p className="text-lg font-semibold  sm:text-base">Know the assumptions</p>
                  </div>
                  <p className="md:text-base text-sm text-zinc-900">
                    All recipes are written using certain conventions, which define the
                    characteristics of common ingredients. The rules vary from place to place.
                  </p>
                </div>
                <div className="rounded lg:p-5 lg:transition lg:duration-300 lg:hover:bg-teal-50">
                  <div className="flex items-center mb-1">
                    <span className="flex items-center justify-center w-4 h-4 mr-2 md:text-sm text-xs font-medium text-white rounded md:text-teal-900 bg-green-400 ">
                      3
                    </span>
                    <p className="text-lg font-semibold  sm:text-base">Figure out the timing</p>
                  </div>
                  <p className="md:text-base text-sm text-zinc-900">
                    Check the “prep time” and “total time” listed at the top to be sure you have
                    enough time to complete the recipe. Look for hints, such as the words
                    “meanwhile” .
                  </p>
                </div>
                <div className="rounded lg:p-5 lg:transition lg:duration-300 lg:hover:bg-indigo-50">
                  <div className="flex items-center mb-1">
                    <span className="flex items-center justify-center w-4 h-4 mr-2 md:text-sm text-xs font-medium text-teal-900 rounded md:text-white bg-green-400">
                      4
                    </span>
                    <p className="text-lg font-semibold  sm:text-base">Plan ahead</p>
                  </div>
                  <p className="md:text-base text-sm text-zinc-900">
                    Missing a prep instruction can leave you scrambling in the middle of a recipe.
                    Keep your eyes peeled for time-consuming steps and be careful.
                  </p>
                </div>
              </div>
              <div className="relative md:col-span-2 lg:col-span-2">
                <img
                  className="inset-0 object-cover object-bottom w-full h-56 rounded shadow-lg lg:absolute lg:h-full"
                  src="/assets/joinus/3.jpeg"
                  alt="Join us image"
                />
              </div>
            </div>
          </div>
          {/* <div className="container max-w-5xl mx-auto m-8">
            <h1 className="w-full my-2 text-5xl font-bold leading-tight text-center text-zinc-800">
              Title
            </h1>
            <div className="w-full mb-4">
              <div className="h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"></div>
            </div>
            <div className="flex flex-wrap">
              <div className="w-5/6 sm:w-1/2 p-6">
                <h3 className="text-3xl text-zinc-800 font-bold leading-none mb-3">
                  Lorem ipsum dolor sit amet
                </h3>
                <p className="text-zinc-600 mb-8">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at ipsum eu nunc
                  commodo posuere et sit amet ligula.
                  <br />
                  <br />
                  Images from:
                  <a className="text-pink-500 underline" href="https://undraw.co/">
                    undraw.co
                  </a>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap flex-col-reverse sm:flex-row">
              <div className="w-full sm:w-1/2 p-6 mt-6"></div>
              <div className="w-full sm:w-1/2 p-6 mt-6">
                <div className="align-middle">
                  <h3 className="text-3xl text-zinc-800 font-bold leading-none mb-3">
                    Lorem ipsum dolor sit amet
                  </h3>
                  <p className="text-zinc-600 mb-8">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at ipsum eu
                    nunc commodo posuere et sit amet ligula.
                    <br />
                    <br />
                    Images from:
                    <a className="text-pink-500 underline" href="https://undraw.co/">
                      undraw.co
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </section>
        <section className="bg-white border-b py-8">
          <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
            <div className="grid gap-6 row-gap-10 lg:grid-cols-2">
              <div className="lg:py-6 lg:pr-16">
                <div className="flex">
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                        <svg
                          className="w-4 text-zinc-600"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <line fill="none" strokeMiterlimit="10" x1="12" y1="2" x2="12" y2="22" />
                          <polyline fill="none" strokeMiterlimit="10" points="19,15 12,22 5,15" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-px h-full bg-zinc-300" />
                  </div>
                  <div className="pt-1 pb-8">
                    <p className=" mb-2 text-lg font-bold">Step 1</p>
                    <p className="text-zinc-700">
                      All recipes are written using certain conventions, which define the
                      characteristics of common ingredients. The rules vary from place to place.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                        <svg
                          className="w-4 text-zinc-600"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <line fill="none" strokeMiterlimit="10" x1="12" y1="2" x2="12" y2="22" />
                          <polyline fill="none" strokeMiterlimit="10" points="19,15 12,22 5,15" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-px h-full bg-zinc-300" />
                  </div>
                  <div className="pt-1 pb-8">
                    <p className=" mb-2 text-lg font-bold">Step 2</p>
                    <p className="text-zinc-700">
                      The first mate and his Skipper too will do their very best to make the others
                      comfortable in their tropic island nest. Michael Knight a young loner.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                        <svg
                          className="w-4 text-zinc-600"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <line fill="none" strokeMiterlimit="10" x1="12" y1="2" x2="12" y2="22" />
                          <polyline fill="none" strokeMiterlimit="10" points="19,15 12,22 5,15" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-px h-full bg-zinc-300" />
                  </div>
                  <div className="pt-1 pb-8">
                    <p className=" mb-2 text-lg font-bold">Step 3</p>
                    <p className="text-zinc-700">
                      Tell them I hate them. Is the Space Pope reptilian!? Tell her she looks thin.
                      Hello, little man. I will destroy you!
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                        <svg
                          className="w-4 text-zinc-600"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <line fill="none" strokeMiterlimit="10" x1="12" y1="2" x2="12" y2="22" />
                          <polyline fill="none" strokeMiterlimit="10" points="19,15 12,22 5,15" />
                        </svg>
                      </div>
                    </div>
                    <div className="w-px h-full bg-zinc-300" />
                  </div>
                  <div className="pt-1 pb-8">
                    <p className=" mb-2 text-lg font-bold">Step 4</p>
                    <p className="text-zinc-700">
                      If one examines precultural libertarianism, one is faced with a choice: either
                      accept rationalism or conclude that context is a product.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                        <svg
                          className="w-6 text-zinc-600"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <polyline
                            fill="none"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeMiterlimit="10"
                            points="6,12 10,16 18,8"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="pt-1">
                    <p className="mb-2 text-lg font-bold">Success</p>
                    <p className="text-zinc-700" />
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  className="inset-0 object-cover object-bottom w-full rounded shadow-lg h-96 lg:absolute lg:h-full"
                  src="/assets/joinus/2.jpeg"
                  alt="Join us poster"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white">
          <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
            <div className="grid gap-10 row-gap-8 lg:grid-cols-3">
              <div>
                <div className="flex">
                  <h6 className="mr-2 text-4xl font-bold md:text-5xl text-blue-500">86K</h6>
                  <div className="flex items-center justify-center rounded-full bg-green-200 mb-9 w-7 h-7">
                    <svg
                      className="text-teal-900 w-7 h-7"
                      stroke="currentColor"
                      viewBox="0 0 52 52"
                    >
                      <polygon
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        points="29 13 14 29 25 29 23 39 38 23 27 23"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mb-2 font-bold md:text-lg ">Downloads</p>
                <p className="text-zinc-700">
                  Three movie stars, Chloe, Lexa, and Jon, are filming a movie in the Amazon.
                  They’re very famous and very high-maintenance effort.
                </p>
              </div>
              <div>
                <div className="flex">
                  <h6 className="mr-2 text-4xl font-bold md:text-5xl text-blue-500">1.3K</h6>
                  <div className="flex items-center justify-center rounded-full bg-green-200 mb-9 w-7 h-7">
                    <svg
                      className="text-teal-900 w-7 h-7"
                      stroke="currentColor"
                      viewBox="0 0 52 52"
                    >
                      <polygon
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        points="29 13 14 29 25 29 23 39 38 23 27 23"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mb-2 font-bold md:text-lg ">Subscribers</p>
                <p className="text-zinc-700">
                  One day, after filming a scene deep in the rainforest, the three actors and their
                  agents decide to head back to home base by foot.
                </p>
              </div>
              <div>
                <div className="flex">
                  <h6 className="mr-2 text-4xl font-bold md:text-5xl text-blue-500">52M</h6>
                  <div className="flex items-center justify-center rounded-full bg-green-200 mb-9 w-7 h-7">
                    <svg
                      className="text-teal-900 w-7 h-7"
                      stroke="currentColor"
                      viewBox="0 0 52 52"
                    >
                      <polygon
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        points="29 13 14 29 25 29 23 39 38 23 27 23"
                      />
                    </svg>
                  </div>
                </div>
                <p className="mb-2 font-bold md:text-lg ">Cookies</p>
                <p className="text-zinc-700">
                  Suddenly, they come to a large river. On the riverbank, they find a small rowboat,
                  but it’s only big enough to hold two of them at one time.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white py-8">
          {/* <div className="container mx-auto px-2 pt-4 pb-12 text-zinc-800">
            <h1 className="w-full my-2 text-5xl font-bold leading-tight text-center text-zinc-800">
              Pricing
            </h1>
            <div className="w-full mb-4">
              <div className="h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"></div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center pt-12 my-12 sm:my-4">
              <div className="flex flex-col w-5/6 lg:w-1/4 mx-auto lg:mx-0 rounded-none lg:rounded-l-lg bg-white mt-4">
                <div className="flex-1 bg-white text-zinc-600 rounded-t rounded-b-none overflow-hidden shadow">
                  <div className="p-8 text-3xl font-bold text-center border-b-4">Free</div>
                  <ul className="w-full text-center md:text-base text-sm">
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                  </ul>
                </div>
                <div className="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow p-6">
                  <div className="w-full pt-6 text-3xl text-zinc-600 font-bold text-center">
                    £0
                    <span className="text-base">for one user</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <button className="mx-auto lg:mx-0 btn btn--ternary bg-white text-zinc-800 font-bold rounded-sm my-6 py-3 px-14 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
                      Sign Up
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col w-5/6 lg:w-1/3 mx-auto lg:mx-0 rounded-lg bg-white mt-4 sm:-mt-6 shadow-lg z-10">
                <div className="flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow">
                  <div className="w-full p-8 text-3xl font-bold text-center">Basic</div>
                  <div className="h-1 w-full gradient my-0 py-0 rounded-t"></div>
                  <ul className="w-full text-center text-base font-bold">
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                  </ul>
                </div>
                <div className="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow p-6">
                  <div className="w-full pt-6 text-4xl font-bold text-center">
                    £x.99
                    <span className="text-base">/ per user</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <button className="mx-auto lg:mx-0 btn btn--ternary bg-white text-zinc-800 font-bold rounded-sm my-6 py-3 px-14 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
                      Sign Up
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col w-5/6 lg:w-1/4 mx-auto lg:mx-0 rounded-none lg:rounded-l-lg bg-white mt-4">
                <div className="flex-1 bg-white text-zinc-600 rounded-t rounded-b-none overflow-hidden shadow">
                  <div className="p-8 text-3xl font-bold text-center border-b-4">Pro</div>
                  <ul className="w-full text-center md:text-base text-sm">
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                    <li className="border-b py-4">Thing</li>
                  </ul>
                </div>
                <div className="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow p-6">
                  <div className="w-full pt-6 text-3xl text-zinc-600 font-bold text-center">
                    £x.99
                    <span className="text-base">/ per user</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <button className="mx-auto lg:mx-0 btn btn--ternary bg-white text-zinc-800 font-bold rounded-sm my-6 py-3 px-14 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
                      Sign Up
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </section>
        <img src="/assets/svg/joinus-2.svg" />
        <section className="container grid place-items-center mx-auto text-center py-6 ">
          {/* <h1 className="w-full my-2 text-5xl font-bold leading-tight text-center text-white">
            Start your eBay selling journey today.
          </h1> */}
          <div className="w-full mb-4">
            <div className="h-1 mx-auto bg-white w-1/6 opacity-25 my-0 py-0 rounded-t"></div>
          </div>
          <h3 className="my-4 text-3xl leading-tight">
            {" "}
            Start your Arktastic selling journey today.
          </h3>
          <button className="mx-auto lg:mx-0 btn btn--ternary bg-white text-zinc-800 font-bold rounded-sm my-6 py-3 px-14 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
            Join us now
          </button>
          {/* <button className="hidden btn btn--primary"></button> */}
        </section>
      </div>
    </main>
  );
};

export default Joinus;
