import { useMutation } from "urql";
import { useEffect, useState } from "react";
import { createContainer } from "unstated-next";
import { useLogContainer } from "../pages/useLogContainer";

const EditPassword = `
mutation j ($username:ID,$password:String){
    updateAccount(username:$username,password:$password){
      username
      password
    }
  }
`;

function useEditPassword() {
  const { userName } = useLogContainer.useContainer();
  const [editPasswordResule, editPassword] = useMutation(EditPassword);
  const [password, setPassword] = useState<string>("");

  const editPasswordVariables = { username: userName, password: password };
  const [postStatus, setPost] = useState<string>("");
  useEffect(() => {
    if (editPasswordResule.data) {
      setPost("success");
      alert("成功");
    } else if (editPasswordResule.error) {
      setPost("failed");
      alert("修改密码失败，请重试");
    }
  }, [editPasswordResule.data, editPasswordResule.error]);
  return {
    userName,
    editPassword,
    editPasswordResule,
    editPasswordVariables,
    setPassword,
    password,
    postStatus,
  };
}
export const EditPasswordContainer = createContainer(useEditPassword);
