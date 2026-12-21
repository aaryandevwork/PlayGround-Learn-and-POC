import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import StudentProtected from "./protected/StudentProtected";
import PublicProtected from "./protected/PublicProtected";
import AdminProtected from "./protected/AdminProtected";

import StudentLayout from "../app/layouts/StudentLayout";
import AuthLayout from "../app/layouts/AuthLayout";
import AdminLayout from "../app/layouts/AdminLayout";
import CodeEditorLayout from "../app/layouts/CodeEditorLayout";
import PageLoader from "../shared/ui/components/PageLoader";

// Auth pages
const LoginPage = lazy(() =>
  import("../features/auth/ui/pages/LoginPage")
);
const RegisterPage = lazy(() =>
  import("../features/auth/ui/pages/RegisterPage")
);
const DocumentationPage = lazy(() =>
  import("../features/auth/ui/pages/DocumentationPage")
);

// Shared pages
const HomePage = lazy(() =>
  import("../shared/ui/pages/HomePage")
);
const HeroPage = lazy(() =>
  import("../shared/ui/pages/HeroPage")
);

// Student pages
const DashboardPage = lazy(() =>
  import("../features/dashboard/ui/pages/DashboardPage")
);
const QuestionsPage = lazy(() =>
  import("../features/questions/ui/pages/QuestionsPage")
);
const QuestionDetailsPage = lazy(() =>
  import("../features/questions/ui/pages/QuestionDetailsPage")
);
const SubmissionsPage = lazy(() =>
  import("../features/submissions/ui/pages/SubmissionsPage")
);
const LeaderboardPage = lazy(() =>
  import("../features/leaderboard/ui/pages/LeaderboardPage")
);
const StudentProfilePage = lazy(() =>
  import("../features/profile/ui/pages/StudentProfilePage")
);

// Code editor pages
const PythonEditorPage = lazy(() =>
  import("../features/python/ui/pages/PythonEditorPage")
);
const SqlEditorPage = lazy(() =>
  import("../features/sql/ui/pages/SqlEditorPage")
);
const SQLQuestionEditor = lazy(() =>
  import("../features/sql/ui/pages/SQLQuestionEditor")
);

// Admin pages
const AdminDashboardPage = lazy(() =>
  import("../features/admin/dashboard/pages/AdminDashboardPage")
);
const AdminQuestionsPage = lazy(() =>
  import("../features/admin/question-management/pages/AdminQuestionsPage")
);
const CreateQuestionPage = lazy(() =>
  import("../features/admin/question-management/pages/CreateQuestionPage")
);
const EditQuestionPage = lazy(() =>
  import("../features/admin/question-management/pages/EditQuestionPage")
);
const AdminQuestionDetailsPage = lazy(() =>
  import("../features/admin/question-management/pages/AdminQuestionDetailsPage")
);
const AdminUsersPage = lazy(() =>
  import("../features/admin/users/pages/AdminUsersPage")
);
const AdminSubmissionsPage = lazy(() =>
  import("../features/admin/submissions/pages/AdminSubmissionsPage")
);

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
  return (
    <Suspense fallback={<PageLoader message="Loading workspace..." />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default AppRoutes;
