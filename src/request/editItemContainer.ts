import { useMutation } from "urql";
import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const UpdateItem = `
mutation ($item:String,$itemId:String) {
    updateList(item:$item,itemId:$itemId){
      item
    }
  }
`;

function useEditItem() {
  const [editItemResule, editItem] = useMutation(UpdateItem);
  const [editNewItem, setEditItem] = useState<string>("");
  const [editItemId, setEditItemId] = useState<string>("");

  const editVariables = { item: editNewItem, itemId: editItemId };
  const [postStatus, setPost] = useState<string>("");
  useEffect(() => {
    if (editItemResule.data) {
      setPost("success");
      alert("成功");
    } else if (editItemResule.error) {
      setPost("failed");
      alert("修改失败，请重试");
    }
  }, [editItemResule.data, editItemResule.error]);
  return {
    editItem,
    editItemResule,
    editVariables,
    setEditItem,
    setEditItemId,
    postStatus,
  };
}
export const EditItemContainer = createContainer(useEditItem);
