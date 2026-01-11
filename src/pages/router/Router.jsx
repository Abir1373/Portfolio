import { createBrowserRouter } from "react-router";
import EntryLayout from "../../layouts/EntryLayout";
import Home from "../home/Home";
import Contact from "../contact/Contact";
import Projects from "../projects/Projects";
import Locked from "../locked_page/Locked";
import PrivateRoute from "../../../routes/PrivateRoute";

export const Router = createBrowserRouter([
  {
    path: "/",
    Component: EntryLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "locked_page",
        Component: Locked,
      },
      {
        path: "projects",
        Component: Projects,
      },
      {
        path: "contact",
        element: (
          <PrivateRoute>
            <Contact />
          </PrivateRoute>
        ),
      },
    ],
  },
]);
