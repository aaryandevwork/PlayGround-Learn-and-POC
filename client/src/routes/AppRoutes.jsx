import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import StudentProtected from "./protected/StudentProtected";
import PublicProtected from "./protected/PublicProtected";
import AdminProtected from "./protected/AdminProtected";
import StudentLayout from "../app/layouts/StudentLayout";
import AuthLayout from "../app/layouts/AuthLayout";
import AdminLayout from "../app/layouts/AdminLayout";
import DashboardPage from "../features/dashboard/ui/pages/DashboardPage";
import QuestionsPage from "../features/questions/ui/pages/QuestionsPage";
import HomePage from "../shared/ui/pages/HomePage";
import QuestionDetailsPage from "../features/questions/ui/pages/QuestionDetailsPage";
import PythonEditorPage from "../features/python/ui/pages/PythonEditorPage";
import SqlEditorPage from "../features/sql/ui/pages/SqlEditorPage";
import SQLQuestionEditor from "../features/sql/ui/pages/SQLQuestionEditor";
import SubmissionsPage from "../features/submissions/ui/pages/SubmissionsPage";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";
import HeroPage from "../shared/ui/pages/HeroPage";
import PythonEditorPageSecond from "../features/python/ui/pages/PythonEditorPageSecond";
import AdminDashboardPage from "../features/admin/dashboard/pages/AdminDashboardPage";
import AdminQuestionsPage from "../features/admin/question-management/pages/AdminQuestionsPage";
import CreateQuestionPage from "../features/admin/question-management/pages/CreateQuestionPage";
import EditQuestionPage from "../features/admin/question-management/pages/EditQuestionPage";
import AdminQuestionDetailsPage from "../features/admin/question-management/pages/AdminQuestionDetailsPage";
import AdminUsersPage from "../features/admin/users/pages/AdminUsersPage";
import AdminSubmissionsPage from "../features/admin/submissions/pages/AdminSubmissionsPage";
import CodeEditorLayout from "../app/layouts/CodeEditorLayout";
import LeaderboardPage from "../features/leaderboard/ui/pages/LeaderboardPage";
import StudentProfilePage from "../features/profile/ui/pages/StudentProfilePage";
import DocumentationPage from "../features/auth/ui/pages/DocumentationPage";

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
      path: "/guide",
      element: <DocumentationPage />,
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
              element: <DashboardPage />,
            },
            {
              path: "home",
              element: <HomePage />,
            },
            {
              path: "questions",
              element: <QuestionsPage />,
            },
            {
              path: "question/:id",
              element: <QuestionDetailsPage />,
            },
            {
              path: "submissions",
              element: <SubmissionsPage />,
            },
            {
              path: "leaderboard",
              element: <LeaderboardPage />,
            },
            {
              path: "profile",
              element: <StudentProfilePage />,
            },
          ],
        },
        {
          path: "codeEditor",
          element: <CodeEditorLayout />,
          children: [
            {
              index: true,
              element: <div>Welcome to Code Editor</div>,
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
          ],
        },
      ],
    },
    {
      path: "/admin",
      element: <AdminProtected />,
      children: [
        {
          path: "",
          element: <AdminLayout />,
          children: [
            {
              path: "",
              element: <AdminDashboardPage />,
            },
            {
              path: "questions",
              element: <AdminQuestionsPage />,
            },
            {
              path: "questions/new",
              element: <CreateQuestionPage />,
            },
            {
              path: "questions/:id",
              element: <AdminQuestionDetailsPage />,
            },
            {
              path: "questions/:id/edit",
              element: <EditQuestionPage />,
            },
            {
              path: "users",
              element: <AdminUsersPage />,
            },
            {
              path: "submissions",
              element: <AdminSubmissionsPage />,
            },
            {
              path: "leaderboard",
              element: <LeaderboardPage />,
            },
          ],
        },
      ],
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
    {
      path: "/HeroPage",
      element: <HeroPage />,
    },
]);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
