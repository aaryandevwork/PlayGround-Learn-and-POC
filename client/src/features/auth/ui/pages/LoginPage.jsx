import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { GraduationCap } from "lucide-react";
import AuthNavBar from "../components/AuthNavBar";
import AuthFooter from "../components/AuthFooter";
import RightSideVisualSection from "../components/RightSideVIsualSection";
import LoginHeader from "../components/LoginHeader";
import LoginSocialButtons from "../components/LoginSocialButtons";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../../hooks/useAuth";
import { loginUser } from "../../state/authSlice";

const LoginPage = () => {
  const [accountType, setAccountType] = useState("student");

  const navigate = useNavigate();
  const { login, loading, error, clearAuthError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberDevice: true,
    },
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    clearAuthError();

    const resultAction = await login({
      email: data.email,
      password: data.password,
    });

    if (loginUser.fulfilled.match(resultAction)) {
      const userRole = resultAction.payload?.user?.role;

      if (userRole === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/student/", { replace: true });
      }
    }
  };

  const isFormLoading = loading || isSubmitting;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-app)] font-sans text-[var(--text-primary)]">
      <AuthNavBar />

      <main className="w-full flex-1 pt-6">
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-[1440px] items-center px-4 py-10 sm:px-6 lg:px-8 lg:py-2">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Login Section */}
            <div className="mx-auto flex w-full max-w-lg flex-col justify-center py-4 lg:col-span-6 lg:mx-0 xl:col-span-5">
              <LoginHeader
                accountType={accountType}
                onAccountTypeChange={setAccountType}
              />

              <LoginSocialButtons />

              <LoginForm
                register={register}
                handleSubmit={handleSubmit}
                errors={errors}
                onSubmit={onSubmit}
                error={error}
                isFormLoading={isFormLoading}
              />

              {/* Register Link */}
              <div className="mt-7 text-center text-sm text-[var(--text-secondary)]">
                Don&apos;t have a student account?
                <Link
                  to="/register"
                  className="ml-1 font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Create free student account
                </Link>
              </div>

              {/* Institution Login */}
              <div className="mt-5 flex items-center gap-2 rounded bg-[var(--bg-muted)] p-3 text-sm text-[var(--text-secondary)]">
                <GraduationCap
                  size={20}
                  className="shrink-0 text-[var(--color-primary)]"
                />
                <span>
                  Enrolled in a partner CS course?{" "}
                  <a
                    href="#"
                    className="font-medium text-[var(--color-primary)] hover:underline"
                  >
                    Log in via Canvas/LTI
                  </a>
                </span>
              </div>
            </div>

            {/* RIGHT: Visual Section */}
            <RightSideVisualSection />
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
};

export default LoginPage;
