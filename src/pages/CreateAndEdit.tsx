import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import { addtask, updatetask, type taskEntry } from "../app/features/taskSlice";
import { useNavigate, useParams } from "react-router-dom";
import type { RootState } from "../app/store";
import CustomSelect from "../common/CustomSelect";
import CustomInput from "../common/CustomInput";
import CustomButton from "../common/CustomButton";
import "../styles/home.scss";

const CreateAndEdit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); 
  const entry = useSelector((state: RootState) =>
    state.task.entries.find((e) => e.id === id)
  );
  const [done, setDone] = useState<boolean>(false)

  
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Omit<taskEntry, "id">>();

  useEffect(() => {
    if (entry) {
      setValue("name", entry.name);
      setValue("description", entry.description);
      setValue("categories", entry.categories);
      setDone(entry.done ?? false); 
    }
  }, [entry, setValue]);

  const onSubmit = (data: Omit<taskEntry, "id">) => {
    if (entry) {
      dispatch(updatetask({ id: entry.id, ...data, done }));
    } else {
      dispatch(addtask({ id: uuidv4(), ...data, done }));
    }
    reset();
    navigate("/home");
  };

  return (
    <div className="task-tracker">
        <div className="task-header">
      <h2>{entry ? "Edit Task" : "Create Task"}</h2>
      <div>
      <CustomButton
        type="button"
        label="Back"
        variant="primary"
        onClick={() => navigate("/home")}
      />
      </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Name"
          name="name"
          register={register}
          validation={{ required: "Name is required" }}
          error={errors.name?.message}
        />
        <CustomInput
          label="Description"
          name="description"
          register={register}
          validation={{ required: "Description is required" }}
          error={errors.description?.message}
        />
        <CustomSelect
          label="Categories"
          name="categories"
          options={["personal", "professional", "house hold"]}
          register={register}
          validation={{ required: "Category is required" }}
          error={errors.categories?.message}
        />
        <CustomButton
          type="submit"
          label={entry ? "Update Task" : "Add Task"}
          variant="success"
        />
      </form>
    </div>
  );
};

export default CreateAndEdit;
