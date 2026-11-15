import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import StudentProtected from "./protected/StudentProtected";
import StudentLayout from "../app/layouts/StudentLayout";
import DashboardPage from "../features/dashboard/ui/pages/DashboardPage";
import QuestionsPage from "../features/questions/ui/pages/QuestionsPage";
import HomePage from "../shared/ui/pages/HomePage";
import QuestionDetailsPage from "../features/questions/ui/pages/QuestionDetailsPage";
import PythonEditorPage from "../features/python/ui/pages/PythonEditorPage";
import SqlEditorPage from "../features/sql/ui/pages/SqlEditorPage";
import SQLQuestionEditor from "../features/sql/ui/pages/SQLQuestionEditor";
import SubmissionsPage from "../features/submissions/ui/pages/SubmissionsPage";
import PublicProtected from "./protected/PublicProtected";
import AuthLayout from "../app/layouts/AuthLayout";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";

const AppRoutes = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicProtected />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <LoginPage />,
            },
            {
              path: "register",
              element: <RegisterPage />,
            },
          ],
        },
      ],
    },
    {
      path: "/student",
      element: <StudentProtected />,
      children: [
        {
          path: "",
          element: <StudentLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            {
              path: "questions",
              element: <QuestionsPage />,
            },
            {
              path: "questions/:id",
              element: <QuestionDetailsPage />,
            },
            {
              path: "python",
              element: <PythonEditorPage />,
            },
            {
              path: "sql",
              element: <SqlEditorPage />,
            },
            {
              path: "sql/question",
              element: <SQLQuestionEditor />,
            },
            {
              path: "submissions",
              element: <SubmissionsPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
