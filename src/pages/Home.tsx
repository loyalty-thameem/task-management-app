import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import {
  deletetask,
  toggletaskdone,
  type taskEntry,
} from "../app/features/taskSlice";
import "../styles/home.scss";
import CustomButton from "../common/CustomButton";
import { useNavigate } from "react-router-dom";
import CustomCheckbox from "../common/CustomCheckbox";
import CustomSelect from "../common/CustomSelect";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const taskList = useSelector((state: RootState) => state.task.entries);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const {
    reset,
    formState: { errors },
  } = useForm<Omit<taskEntry, "id">>();

  const filteredTasks = taskList.filter((task) => {
    const matchesSearch = task.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory
      ? task.categories === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string) => {
    dispatch(deletetask(id));
    if (editingId === id) {
      reset();
      setEditingId(null);
    }
  };

  return (
    <div>
      <div className="task-filters">
        <input
          type="text"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <CustomSelect
          label="Filter by Category"
          name="categories"
          options={["personal", "professional", "house hold"]}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        />
      </div>
      <div className="task-tracker">
        <div className="task-header">
          <h2>Task Tracker</h2>
          <div>
            <CustomButton
              type="button"
              label="Add Task"
              variant="success"
              onClick={() => navigate("/home/create")}
            />
          </div>
        </div>
        <div className="task-history">
          <h3>Task History</h3>

          <table className="task-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks?.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.name}</td>
                  <td>{entry.description}</td>
                  <td>{entry.categories}</td>
                  <td>
                    <CustomCheckbox
                      checked={entry.done ?? false}
                      onChange={() => dispatch(toggletaskdone(entry.id))}
                      label={entry.done ? "Done" : "Pending"}
                    />
                  </td>
                  <td>
                    <CustomButton
                      label="Edit"
                      onClick={() => navigate(`/home/edit/${entry.id}`)}
                    />
                    <CustomButton
                      label="Delete"
                      onClick={() => handleDelete(entry.id)}
                      variant="danger"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
