import React from "react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  createRoutine,
  listRoutine,
} from "../../redux/routine/routineAction.js";

import RoutineModal from "../../components/reusable/RoutineModal.js/RoutineModal";
import { FiEdit } from "react-icons/fi";
import { Link } from "react-router-dom";

const RoutineScreen = () => {
  const dispatch = useDispatch();

  // State to hold the list of people
  const [routineList, setRoutineList] = useState([]);

  // State to hold the current person's properties
  const [routine, setRoutine] = useState({
    name: "",
    type: "",
    season: "",
    products: [],
  });

  const routineState = useSelector((state) => state.routineState);
  const { routines } = routineState;

  useEffect(() => {
    dispatch(listRoutine());
  }, []);

  // Function to handle input changes for each property
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setRoutine({ ...routine, [name]: value });
  };

  // Function to handle adding a person to the list
  const handleAddPerson = (e) => {
    e.preventDefault();
    if (
      routine.name.trim() !== "" &&
      routine.type.trim() !== "" &&
      routine.season.trim() !== ""
    ) {
      // setRoutineList([...routineList, routine]);

      dispatch(listRoutine());
      dispatch(createRoutine(routine));
      setRoutine({
        name: "",
        type: "",
        season: "",
        products: "",
        discount: "",
      });
    }
  };

  return (
    <div className="pt-20">
      <RoutineModal
        routine={routine}
        handleInputChange={handleInputChange}
        handleAddPerson={handleAddPerson}
      />
      <div>
        <div className="min-w-full mt-6 mx-6">
          <div>
            {routines?.map((routine, index) => (
              <div
                key={index}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-green-50"
                } flex items-center justify-between mx-6 m-6 rounded-md`}
              >
                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 font-medium text-gray-500">
                  {index + 1}
                </div>
                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500">
                  {routine?.name}
                </div>
                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500">
                  {routine?.type}
                </div>
                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500">
                  {routine?.season}
                </div>

                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500">
                  {routine?.discount} AUD
                </div>
                <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500">
                  {routine?.products?.map((product) => (
                    <ul className="flex flex-col capitalize items-baseline gap-4">
                      <li>{product}</li>
                    </ul>
                  ))}
                </div>

                <Link to={`/routineupdate/${routine?._id}`}>
                  <div className="px-6 py-4 whitespace-no-wrap text-sm leading-5 text-gray-500 cursor-pointer">
                    <FiEdit />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutineScreen;
