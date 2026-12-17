import { useMutation } from "urql";
import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";
import { todoContainer } from "../pages/todoContainer";

const UpdateTodo = `
  mutation ($item: String) {
    createList (item: $item) {
      item
      itemId
    }
  }
`;

function useAddItem() {
  const { todo } = todoContainer.useContainer();
  const [addItemResule, addItem] = useMutation(UpdateTodo);
  const variables = { item: todo };
  const [postStatus, setPost] = useState<string>("");
  useEffect(() => {
    if (addItemResule.data) {
      setPost("success");
      alert("成功");
    } else if (addItemResule.error) {
      setPost("failed");
      alert("添加失败，请重试");
    }
  }, [addItemResule.data, addItemResule.error]);
  return { addItem, addItemResule, variables, postStatus };
}
export const AddItemContainer = createContainer(useAddItem);
