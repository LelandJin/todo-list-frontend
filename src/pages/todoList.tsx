import React from "react";
import "antd/dist/antd.css";
import { Input, Button } from "antd";
import { todoContainer } from "./todoContainer";

import TodoComponent from "./components/TodoComponent";
import { AddItemContainer } from "../request/addItemContainer";
import { EditItemContainer } from "../request/editItemContainer";
import { DeleteItemContainer } from "../request/deleteItemContainer";
export default function TodoList() {
  const {
    data,
    todo,
    setTodo,
    executeQuery,
  } = todoContainer.useContainer();
  const { addItem } = AddItemContainer.useContainer();

  const handleAddTodo = async () => {
    const trimmed = todo.trim();
    if (!trimmed) {
      return;
    }
    const result = await addItem({ item: trimmed });
    if (!result.error) {
      setTodo("");
      executeQuery({ requestPolicy: "network-only" });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "10px",
        marginTop: "10%",
      }}
    >
      <div>
        <Input
          value={todo}
          placeholder="输入待办事项"
          aria-label="新增待办事项"
          onChange={(event) => {
            setTodo(event.target.value);
          }}
          onPressEnter={handleAddTodo}
          style={{
            width: "250px",
            marginRight: "10px",
            borderRadius: "5px",
            textAlign: "center",
            backgroundColor: "initial",
          }}
        />
        <Button
          type="primary"
          style={{ borderRadius: "3px" }}
          onClick={handleAddTodo}
        >
          add todo
        </Button>
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          marginTop: "10px",
          width: "350px",
        }}
      >
        {data.map((item) => {
          return (
            <EditItemContainer.Provider key={item.itemId}>
              <DeleteItemContainer.Provider>
                <TodoComponent name={item.item} id={item.itemId} />
              </DeleteItemContainer.Provider>
            </EditItemContainer.Provider>
          );
        })}
      </ul>
    </div>
  );
}
