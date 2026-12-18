import { useState } from "react";
import { createContainer } from "unstated-next";

function useLogin() {
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  return { userName, setUserName, password, setPassword };
}
export const useLogContainer = createContainer(useLogin);