import NavItem from "./NavItem";

const NavItemsContainer = ({ list, setIsOpen, title }) => {
  return (
    <>
      <h4 className="ml-1.5 text-zinc-900">{title}</h4>
      <div className="my-2.5">
        {list?.map((item) => (
          <NavItem
            key={item.text}
            permission={item.permission ? item.permission : false}
            link={item.link}
            text={item.text}
            setIsOpen={setIsOpen}
          />
        ))}
      </div>
    </>
  );
};

export default NavItemsContainer;
