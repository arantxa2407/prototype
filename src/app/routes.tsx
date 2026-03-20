import { createBrowserRouter } from "react-router";
import { Onboarding } from "./screens/Onboarding";
import { Login } from "./screens/Login";
import { Register } from "./screens/Register";
import { ForgotPassword } from "./screens/ForgotPassword";
import { Dashboard } from "./screens/Dashboard";
import { Inventory } from "./screens/Inventory";
import { ProductDetail } from "./screens/ProductDetail";
import { AddProduct } from "./screens/AddProduct";
import { Household } from "./screens/Household";
import { Expenses } from "./screens/Expenses";
import { Notifications } from "./screens/Notifications";
import { Settings } from "./screens/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Onboarding,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/inventory",
    Component: Inventory,
  },
  {
    path: "/product/:id",
    Component: ProductDetail,
  },
  {
    path: "/add-product",
    Component: AddProduct,
  },
  {
    path: "/household",
    Component: Household,
  },
  {
    path: "/expenses",
    Component: Expenses,
  },
  {
    path: "/notifications",
    Component: Notifications,
  },
  {
    path: "/settings",
    Component: Settings,
  },
]);
