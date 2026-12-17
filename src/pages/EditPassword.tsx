import React, { useState } from "react";
import { Input, Button } from "antd";
import { EditPasswordContainer } from "../request/editPasswordContainer";

function EditPassword() {
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const {
    userName,
    setPassword,
    editPassword,
  } = EditPasswordContainer.useContainer();

  const handleSubmit = async () => {
    if (!newPassword || !confirmPassword) {
      alert("请输入新密码并确认");
      return;
    }
    if (confirmPassword !== newPassword) {
      alert("密码不一致请核对");
      return;
    }
    setPassword(newPassword);
    const result = await editPassword({
      username: userName,
      password: newPassword,
    });
    if (!result.error) {
      setPassword("");
      setNewPassword("");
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
      <div>
        <Input.Password
          value={newPassword}
          placeholder="新密码"
          aria-label="新密码"
          autoComplete="new-password"
          style={{ color: "#000", marginTop: "10px" }}
          onChange={(event) => {
            setNewPassword(event.target.value);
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
export default EditPassword;
