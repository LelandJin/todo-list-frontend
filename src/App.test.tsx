import React from "react";
import { render } from "@testing-library/react";
import { Provider, createClient } from "urql";
import Home from "./pages/Home";
import { useLogContainer } from "./pages/useLogContainer";
import { PostLoginContainer } from "./request/postLoginContainer";

test("renders login form by default", () => {
  const client = createClient({
    url: "http://localhost:3001/graphql",
  });

  const { getByPlaceholderText, getByRole } = render(
    <Provider value={client}>
      <useLogContainer.Provider>
        <PostLoginContainer.Provider>
          <Home />
        </PostLoginContainer.Provider>
      </useLogContainer.Provider>
    </Provider>
  );

  expect(getByPlaceholderText("username")).toBeInTheDocument();
  expect(getByPlaceholderText("password")).toBeInTheDocument();
  expect(getByRole("button", { name: /login/i })).toBeInTheDocument();
});
