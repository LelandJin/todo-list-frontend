import React from "react";
import { Link, Route, Redirect, Switch } from "react-router-dom";

import "antd/dist/antd.css";
import { Button } from "antd";
import "./todos.css";
import TodoList from "./todoList";
import CreateNewCount from "./CreateNewCount";
import { todoContainer } from "./todoContainer";
import { AddItemContainer } from "../request/addItemContainer";
import EditPassword from "./EditPassword";
import { EditPasswordContainer } from "../request/editPasswordContainer";
import { CreateNewCountContainer } from "../request/createNewCount";

export default function Todos() {
  return (
    <>
      <header>
        <nav aria-label="主导航" className="top-nav">
          <ul>
            <li>
              <Link to="/todos/list/" className="link">
                <Button type="primary">TodoList</Button>
              </Link>
              <Link to="/remove/" className="link">
                <Button type="primary">修改账户密码</Button>
              </Link>
              <Link to="/newcount/" className="link">
                <Button type="primary">创建管理账户</Button>
              </Link>
              <Button
                type="primary"
                onClick={() => {
                  window.location.replace(window.location.origin);
                }}
              >
                注销
              </Button>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Switch>
          <Route path="/todos/list/">
            <todoContainer.Provider>
              <AddItemContainer.Provider>
                <TodoList />
              </AddItemContainer.Provider>
            </todoContainer.Provider>
          </Route>
          <Route path="/remove/">
            <EditPasswordContainer.Provider>
              <EditPassword />
            </EditPasswordContainer.Provider>
          </Route>
          <Route path="/newcount/">
            <CreateNewCountContainer.Provider>
              <CreateNewCount />
            </CreateNewCountContainer.Provider>
          </Route>
          <Redirect to="/todos/list/" />
        </Switch>
      </main>
    </>
  );
}
