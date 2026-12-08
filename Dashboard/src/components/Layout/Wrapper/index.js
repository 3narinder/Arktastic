const Wrapper = ({ children }) => {
  return (
    <main>
      <div className="w-full bg-zinc-100 rounded-md py-1 px-1">{children}</div>
    </main>
  );
};

export default Wrapper;
