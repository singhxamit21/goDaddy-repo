import React, { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LazyWrapper from "../components/common/LazyWrapper";

const RepoList = lazy(() => import("../components/RepoList"));
const RepoDetails = lazy(() => import("../components/RepoDetails"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <LazyWrapper>
        <RepoList />
      </LazyWrapper>
    ),
  },
  {
    path: "/repo/:repoName",
    element: (
      <LazyWrapper>
        <RepoDetails />
      </LazyWrapper>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
