import React from "react"
import { Outlet } from "react-router"
import { Header } from "./Header"
import { Footer } from "./Footer"

const MainLayout: React.FC = (): React.ReactElement => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export { MainLayout }
