import Skeleton from "react-loading-skeleton";

const SkeletonCard = ({ cols = 1, col = 3 }) => {
  let count = Array.from({ length: cols }, (v, i) => i);

  return (
    <>
      {count.map((cc) => (
        <article className={`w-1/2 lg:w-3/12 md:w-4/12 px-2 mb-12`} key={cc}>
          <div className="w-full h-72 bg-zinc-100">{<Skeleton height={240} />}</div>
          <h4 className=" bg-zinc-100 mt-2">{<Skeleton width={40} />}</h4>
          <h4 className=" bg-zinc-100 mt-2 w-3/4">{<Skeleton width={40} />}</h4>
        </article>
      ))}
    </>
  );
};

export default SkeletonCard;
