import React from "react";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import {
  Modal,
  Button,
  Group,
  NumberInput,
  TextInput,
  Box,
} from "@mantine/core";

const RoutineModal = ({ routine, handleInputChange, handleAddPerson }) => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <div>
      <>
        <Modal opened={opened} onClose={close} title="Create Routine">
          <Box maw={320} mx="auto">
            <form onSubmit={handleAddPerson}>
              <TextInput
                label="Name"
                placeholder="Name"
                name="name"
                value={routine.name}
                onChange={handleInputChange}
              />
              <TextInput
                label="Type"
                placeholder="type"
                name="type"
                value={routine.type}
                onChange={handleInputChange}
              />
              <TextInput
                label="Season"
                placeholder="Season"
                name="season"
                value={routine.season}
                onChange={handleInputChange}
              />

              <TextInput
                label="Discount"
                placeholder="Discount"
                name="discount"
                value={routine.discount}
                onChange={handleInputChange}
              />

              <Button
                className="bg-blue-500"
                onClick={handleAddPerson}
                type="submit"
                mt="sm"
              >
                Submit
              </Button>
            </form>
          </Box>
        </Modal>

        <Group position="right">
          <Button className="bg-blue-500" onClick={open}>
            Add Routine
          </Button>
        </Group>
      </>
    </div>
  );
};

export default RoutineModal;
