// components
import VideoTutorials from "./VideoTutorials";
import MyAccordion from "../../../reusable/reuseableComponents/MyAccordion";

const FAQ = () => {
  return (
    <section className="mt-28">
      <div className="flex flex-col lg:flex-row">
        <div className="w-full lg:w-2/6">
          <VideoTutorials />
        </div>
        <div className="w-full lg:w-4/6">
          <MyAccordion
            data={[
              {
                title: "What is data?",
                content:
                  "A simple, accessible foundation for building custom UIs that show and hide content, like togglable accordion panels.",
              },
              {
                title: "What is data?",
                content:
                  "A simple, accessible foundation for building custom UIs that show and hide content, like togglable accordion panels.",
              },
              {
                title: "What is data?",
                content:
                  "A simple, accessible foundation for building custom UIs that show and hide content, like togglable accordion panels.",
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default FAQ;
