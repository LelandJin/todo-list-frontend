import React from "react";
import { Button, Input } from "antd";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import "./button.less";
import "./userLogin.css";
import { useLogContainer } from "./useLogContainer";
import { PostLoginContainer } from "../request/postLoginContainer";
import PostLogin from "../request/PostLogin";

export default function UserLogin() {
  const { setUserName, setPassword } = useLogContainer.useContainer();
  const { executeQuery } = PostLoginContainer.useContainer();

  const handleLogin = () => {
    executeQuery();
  };

  return (
    <main className="login-container">
      <div className="login-box">
        <Input
          placeholder="username"
          aria-label="用户名"
          autoComplete="username"
          onChange={(event) => {
            setUserName(event.target.value);
          }}
        />
        <Input.Password
          placeholder="password"
          aria-label="密码"
          autoComplete="current-password"
          iconRender={(visible) =>
            visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
          }
          onChange={(event) => {
            setPassword(event.target.value);
          }}
          onPressEnter={handleLogin}
        />
        <Button type="primary" onClick={handleLogin}>
          login
        </Button>
      </div>
      <PostLogin />
    </main>
  );
}
