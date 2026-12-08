import { Modal, Button, Group } from "@mantine/core";
import React, { useEffect, useState } from "react";
import { BiPlus, BiCheck } from "react-icons/bi";
import { useDisclosure } from "@mantine/hooks";
import { useDispatch, useSelector } from "react-redux";

//routines imports
import {
  listRoutine,
  addProductToRoutine,
} from "../../../../redux/routine/routineAction";

const RoutineProductAdd = ({ product }) => {
  const [added, setAdded] = useState(false);

  const [opened, { open, close }] = useDisclosure(false);

  const dispatch = useDispatch();
  const routineState = useSelector((state) => state.routineState);
  const { routines, addProduct } = routineState;
  console.log(product);

  useEffect(() => {
    dispatch(listRoutine());
  }, []);

  const handleSubmit = (id) => {
    let obj = {
      productName: product.name,
      productId: product._id,
    };

    dispatch(addProductToRoutine(id, obj));
  };
  return (
    <div>
      {/* ADD TO ROUTINE */}
      <Modal opened={opened} onClose={close}>
        <div className="pl-2 text-zinc-600 text-sm tracking-wide">
          Add this product to Routine
        </div>
        {routines?.map((routine) => (
          <div
            key={routine?._id}
            onClick={() => handleSubmit(routine?._id)}
            className="flex items-center justify-between shadow-md my-4 rounded-sm bg-zinc-50 p-4"
          >
            <div className="text-sm leading-5 capitalize tracking-wide text-zinc-500">
              {routine?.name}
            </div>

            <div>
              {added === false ? (
                <div className="cursor-pointer" onClick={() => setAdded(true)}>
                  <BiPlus />
                </div>
              ) : (
                <div className="cursor-pointer">
                  <BiCheck />
                </div>
              )}
            </div>
          </div>
        ))}
      </Modal>

      <Group position="center">
        <Button className="bg-blue-500" onClick={open}>
          Open modal
        </Button>
      </Group>
    </div>
  );
};

export default RoutineProductAdd;
