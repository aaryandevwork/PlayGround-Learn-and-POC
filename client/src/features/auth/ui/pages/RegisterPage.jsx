import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { GraduationCap } from "lucide-react";
import AuthNavBar from "../components/AuthNavBar";
import AuthFooter from "../components/AuthFooter";
import RightSideProductPanel from "../components/RightSideProductPanel";
import RegisterHeader from "../components/RegisterHeader";
import RegisterSocialButtons from "../components/RegisterSocialButtons";
import RegisterForm from "../components/RegisterForm";
import { useAuth } from "../../hooks/useAuth";
import { registerUser } from "../../state/authSlice";

export default function RegisterPage() {
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const { register: registerAuth, loading } = useAuth();

  const {
    register: registerField,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      studentId: "",
      academicSection: "",
      acceptedTerms: true,
    },
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    setServerError("");
    setSuccessMessage("");

    const resultAction = await registerAuth({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      studentId: data.studentId.trim(),
      academicSection: data.academicSection.trim(),
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    if (registerUser.fulfilled.match(resultAction)) {
      setSuccessMessage(
        "Account created successfully! Redirecting to sign in..."
      );
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      setServerError(
        resultAction.payload || "Registration failed. Please try again."
      );
    }
  };

  const isFormLoading = loading || isSubmitting;

  return (
    <div className="min-h-screen bg-[var(--bg-app)] font-sans text-[var(--text-primary)]">
      <AuthNavBar />

      <main className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 overflow-hidden px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-10">
        {/* Decorative Background Glow */}
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[var(--bg-info-subtle)] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 top-72 h-96 w-96 rounded-full bg-[var(--bg-info-subtle)] opacity-30 blur-3xl" />

        {/* Left: Registration Section */}
        <section className="relative z-10 space-y-5 lg:col-span-6">
          <RegisterHeader />

          <RegisterSocialButtons />

          <RegisterForm
            registerField={registerField}
            handleSubmit={handleSubmit}
            watch={watch}
            errors={errors}
            onSubmit={onSubmit}
            serverError={serverError}
            successMessage={successMessage}
            isFormLoading={isFormLoading}
          />

          {/* Institution Footer Note */}
          <div className="flex items-center justify-between gap-3 px-1 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <GraduationCap size={14} />
              Enrolled through your institution?
            </span>
            <span className="font-medium text-[var(--color-primary)]">
              Contact your admin
            </span>
          </div>
        </section>

        {/* Right: Product Preview */}
        <RightSideProductPanel />
      </main>

      <AuthFooter />
    </div>
  );
}
