import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "../pages/HomePage";
import PythonEditorPage from "../pages/PythonEditorPage";
import SqlEditorPage from "../pages/SqlEditorPage";
import QuestionsPage from "../pages/QuestionsPage";
import QuestionDetailsPage from "../pages/QuestionDetailsPage";
import SubmissionsPage from "../pages/SubmissionsPage";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/questions",
      element: <QuestionsPage />,
    },
    {
      path: "/python",
      element: <PythonEditorPage />,
    },
    {
      path: "/sql",
      element: <SqlEditorPage />,
    },
    {
      path: "/questions/:id",
      element: <QuestionDetailsPage />,
    },
    {
      path: "/submissions",
      element: <SubmissionsPage />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
