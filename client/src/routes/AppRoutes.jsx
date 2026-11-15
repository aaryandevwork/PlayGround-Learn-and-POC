import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "../pages/HomePage";
import PythonEditorPage from "../pages/PythonEditorPage";
import SqlEditorPage from "../pages/SqlEditorPage";
import QuestionsPage from "../pages/QuestionsPage";
import QuestionDetailsPage from "../pages/QuestionDetailsPage";
import SubmissionsPage from "../pages/SubmissionsPage";
import SQLQuestionEditor from "../pages/SQLQuestionEditor";
import LoginPage from "../pages/LoginPage";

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
    {
      path : "/sql/question",
      element : <SQLQuestionEditor />
    },
    {
      path : "login",
      element : <LoginPage />
    }
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
