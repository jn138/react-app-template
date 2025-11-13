import React from "react"
import { createBrowserRouter, RouterProvider } from "react-router"
import { MainLayout } from "../layouts/MainLayout"
import { HomePage } from "./Home"

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [{ index: true, Component: HomePage }],
  },
])

const Router: React.FC = (): React.ReactElement => (
  <RouterProvider router={router} />
)

export { Router }
