import BlogMainPost from "./Posts/BlogMainPost";
import BlogPost from "./Posts/BlogPost";

const BlogPosts = ({ featured, posts }) => {
  return (
    <div className="mb-16">
      {featured && Object.keys(featured)?.length > 0 && <BlogMainPost featured={featured} />}

      <div className="flex flex-wrap mb-16">
        {posts?.map((post) => (
          <div key={post?._id} className="md:w-1/2 w-full px-2">
            <BlogPost post={post} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPosts;
