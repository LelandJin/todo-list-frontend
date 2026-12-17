import { useMutation } from "urql";
import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";

const CreateNewCount = `
mutation l ($username:ID,$password:String){
    createAccount(username:$username,password:$password){
      username
      password
    }
  }
`;

function useCreateNewCount() {
  const [createNewCountResult, createNewCount] = useMutation(CreateNewCount);
  const [newCountPassword, setNewCountPassword] = useState<string>("");
  const [newCountUserName, setNewCountName] = useState<string>("");

  const createNewCountVariables = {
    username: newCountUserName,
    password: newCountPassword,
  };
  const [postStatus, setPost] = useState<string>("");
  useEffect(() => {
    if (createNewCountResult.data) {
      setPost("success");
      alert("成功");
    } else if (createNewCountResult.error) {
      setPost("failed");
      alert("创建账户失败，请重试");
    }
  }, [createNewCountResult.data, createNewCountResult.error]);
  return {
    createNewCountVariables,
    createNewCount,
    newCountUserName,
    setNewCountName,
    newCountPassword,
    setNewCountPassword,
    postStatus,
  };
}
export const CreateNewCountContainer = createContainer(useCreateNewCount);
