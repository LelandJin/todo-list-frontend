import React, { useState, useEffect, useRef } from "react";
import { Button, Input } from "antd";
import { todoContainer } from "../todoContainer";
import { EditItemContainer } from "../../request/editItemContainer";
import { DeleteItemContainer } from "../../request/deleteItemContainer";

interface TodoComponentProps {
  name: string;
  id: string;
}

const TodoComponent = (props: TodoComponentProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<string>(props.name);
  const {
    setEditItem,
    setEditItemId,
    editItem,
  } = EditItemContainer.useContainer();
  const {
    setDeleteItemId,
    deleteItem,
  } = DeleteItemContainer.useContainer();
  const { executeQuery } = todoContainer.useContainer();

  useEffect(() => {
    setEditItemId(props.id);
    setDeleteItemId(props.id);
  }, [props.id, setEditItemId, setDeleteItemId]);

  const openDialog = () => {
    setDraft(props.name);
    setEditItem(props.name);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleDelete = async () => {
    const result = await deleteItem({ itemId: props.id });
    if (!result.error) {
      executeQuery({ requestPolicy: "network-only" });
    }
  };

  const handleEditSubmit = async () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }
    const result = await editItem({ item: trimmed, itemId: props.id });
    if (!result.error) {
      closeDialog();
      executeQuery({ requestPolicy: "network-only" });
    }
  };

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        justifyContent: "space-between",
        marginTop: "5px",
      }}
    >
      <span>{props.name}</span>
      <div>
        <Button
          style={{ marginRight: "5px", padding: "4px 8px 4px 8px" }}
          type="primary"
          onClick={openDialog}
        >
          edit
        </Button>
        <Button
          style={{ padding: "4px 8px 4px 8px" }}
          type="primary"
          onClick={handleDelete}
        >
          delete
        </Button>
        <dialog
          ref={dialogRef}
          aria-label="编辑待办事项"
          style={{ border: "0px", borderRadius: "6px", padding: "16px" }}
        >
          <Input
            value={draft}
            placeholder="输入新的待办内容"
            aria-label="新的待办内容"
            autoFocus
            onChange={(event) => {
              setDraft(event.target.value);
              setEditItem(event.target.value);
            }}
            onPressEnter={handleEditSubmit}
            style={{
              width: "270px",
              marginRight: "10px",
              borderRadius: "5px",
              textAlign: "center",
              backgroundColor: "initial",
            }}
          />
          <Button
            style={{ marginRight: "6px", padding: "4px 8px 4px 8px" }}
            type="primary"
            onClick={handleEditSubmit}
          >
            submit
          </Button>
          <Button
            style={{ padding: "4px 8px 4px 8px" }}
            onClick={closeDialog}
          >
            cancel
          </Button>
        </dialog>
      </div>
    </li>
  );
};

export default TodoComponent;
