import Link from "next/link";
const Breadcrum = ({ breadcrumObj, current }) => {
  return (
    <div>
      <div className="breadcrum md:text-sm text-xs">
        <span className="text-zinc-500">
          <Link href="/">Home</Link> <span> / </span>
          {breadcrumObj.map((data) => (
            <span key={data.id} className="link">
              <Link href={data.link}>{data.name}</Link> <span> / </span>
            </span>
          ))}
          <span className="">{current}</span>
        </span>
      </div>
    </div>
  );
};

export default Breadcrum;
