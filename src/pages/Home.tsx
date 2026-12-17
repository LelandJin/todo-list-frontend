import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Redirect,
  Switch,
} from "react-router-dom";
import UserLogin from "./userLogin";
import Todos from "./todos";
import { PostLoginContainer } from "../request/postLoginContainer";

export default function Home() {
  const { res } = PostLoginContainer.useContainer();
  const isLoggedIn = Boolean(res.data && res.data.login === "login successed!");

  return (
    <Router>
      {isLoggedIn ? (
        <Todos />
      ) : (
        <Switch>
          <Route exact path="/">
            <UserLogin />
          </Route>
          <Redirect to="/" />
        </Switch>
      )}
    </Router>
  );
}
