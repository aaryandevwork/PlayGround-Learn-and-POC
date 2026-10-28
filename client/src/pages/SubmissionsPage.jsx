import { useSearchParams } from "react-router";
import SubmissionHistory from "../components/SubmissionHistory";

export default function SubmissionsPage() {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");

  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <SubmissionHistory questionId={questionId || undefined} />
    </main>
  );
}
