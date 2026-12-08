import Image from "next/image";

const BlogPostGrid = () => {
  return (
    <div className="mb-16 p-4">
      <div className="text-left mb-6">
        <div className="mb-1 uppercase font-semibold tracking-widest">Instagram posts</div>
      </div>

      <div className="lg:grid md:grid lg:grid-cols-3 md:grid-cols-2 lg:gap-2 md:gap-2 flex flex-wrap gap-4 items-center">
        <a target="_blank" href="https://www.instagram.com/p/ChWUZFLuZI0/">
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/ChWUZFLuZI0/"
              className="h-auto w-full"
              src="/assets/blogInsta/how-to.jpeg"
            />
          </div>
        </a>

        <a target="_blank" href="https://www.instagram.com/p/CiHo3oTt3Bo/?igshid=YmMyMTA2M2Y%3D">
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/ChWUZFLuZI0/"
              className="h-auto w-full"
              src="/assets/blogInsta/casio-vintage.jpeg"
            />
          </div>
        </a>

        <a target="_blank" href="https://www.instagram.com/p/CiMUD-9txzq/?igshid=YmMyMTA2M2Y%3D">
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/ChWUZFLuZI0/"
              className="h-auto w-full"
              src="/assets/blogInsta/peach.jpeg"
            />
          </div>
        </a>

        <a
          target="_blank"
          crossorigin="anonymous"
          href="https://www.instagram.com/p/Cit7V_fPM9k/?utm_source=ig_web_copy_link"
        >
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/Cit7V_fPM9k/?utm_source=ig_web_copy_link"
              className="h-auto w-full"
              src="/assets/blogInsta/philip-watch.jpeg"
            />
          </div>
        </a>

        <a target="_blank" href="https://www.instagram.com/p/CirdN6nOv3I/?igshid=YzA2ZDJiZGQ=">
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/CirdN6nOv3I/?igshid=YzA2ZDJiZGQ="
              className="h-auto w-full"
              src="/assets/blogInsta/aha.png"
            />
          </div>
        </a>

        <a target="_blank" href="https://www.instagram.com/p/CijpSuXpOQq/?igshid=YzA2ZDJiZGQ=">
          <div className="h-auto lg:w-20 md:w-24 w-full mb-4 cursor-pointer">
            <Image
              width={80}
              height={80}
              alt="https://www.instagram.com/p/CijpSuXpOQq/?igshid=YzA2ZDJiZGQ="
              className="h-auto w-full"
              src="/assets/blogInsta/casio-absolute.jpeg"
            />
          </div>
        </a>
      </div>
    </div>
  );
};

export default BlogPostGrid;
