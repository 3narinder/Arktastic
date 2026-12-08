import { TiStarFullOutline, TiStarHalfOutline, TiStarOutline } from "react-icons/ti";

const UserRating = ({ value, size, colorClass }) => {
  return (
    <div className={`${colorClass ? colorClass : ""} flex`}>
      {value >= 1 ? (
        <TiStarFullOutline size={size} />
      ) : value >= 0.5 ? (
        <TiStarHalfOutline size={size} />
      ) : (
        <TiStarOutline size={size} />
      )}
      {value >= 2 ? (
        <TiStarFullOutline size={size} />
      ) : value >= 1.5 ? (
        <TiStarHalfOutline size={size} />
      ) : (
        <TiStarOutline size={size} />
      )}
      {value >= 3 ? (
        <TiStarFullOutline size={size} />
      ) : value >= 2.5 ? (
        <TiStarHalfOutline size={size} />
      ) : (
        <TiStarOutline size={size} />
      )}
      {value >= 4 ? (
        <TiStarFullOutline size={size} />
      ) : value >= 3.5 ? (
        <TiStarHalfOutline size={size} />
      ) : (
        <TiStarOutline size={size} />
      )}
      {value >= 5 ? (
        <TiStarFullOutline size={size} />
      ) : value >= 4.5 ? (
        <TiStarHalfOutline size={size} />
      ) : (
        <TiStarOutline size={size} />
      )}
    </div>
  );
};

export default UserRating;
