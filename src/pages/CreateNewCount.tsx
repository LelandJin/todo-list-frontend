import React, { useState } from "react";
import { Input, Button } from "antd";
import { CreateNewCountContainer } from "../request/createNewCount";

function CreateNewCount() {
  const [newPassword, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const {
    newCountUserName,
    setNewCountPassword,
    setNewCountName,
    createNewCount,
  } = CreateNewCountContainer.useContainer();

  const handleSubmit = async () => {
    const username = newCountUserName.trim();
    if (!username) {
      alert("请输入用户名");
      return;
    }
    if (!newPassword || !confirmPassword) {
      alert("请输入密码并确认");
      return;
    }
    if (confirmPassword !== newPassword) {
      alert("密码不一致请核对");
      return;
    }
    setNewCountPassword(newPassword);
    const result = await createNewCount({
      username,
      password: newPassword,
    });
    if (!result.error) {
      setNewCountName("");
      setNewCountPassword("");
      setPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        marginTop: "15%",
      }}
    >
      <div style={{ width: "400px" }}>
        <Input
          value={newCountUserName}
          placeholder="用户名"
          aria-label="用户名"
          autoComplete="username"
          style={{ color: "#000" }}
          onChange={(event) => {
            setNewCountName(event.target.value);
          }}
        />
        <Input.Password
          value={newPassword}
          placeholder="密码"
          aria-label="密码"
          autoComplete="new-password"
          style={{ color: "#000", marginTop: "10px" }}
          onChange={(event) => {
            setPassword(event.target.value);
          }}
        />
        <Input.Password
          value={confirmPassword}
          placeholder="密码确认"
          aria-label="密码确认"
          autoComplete="new-password"
          style={{ marginTop: "10px", color: "#000" }}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
          }}
          onPressEnter={handleSubmit}
        />
        <Button
          type="primary"
          style={{ marginTop: "12px" }}
          onClick={handleSubmit}
        >
          submit
        </Button>
      </div>
    </div>
  );
}
export default CreateNewCount;
