
const QuestionsHeader = () => {
  return (
    <section className="w-full min-w-0">
      {/* Breadcrumb */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] sm:text-xs">
        <span>STUDENT</span>
        <span>/</span>
        <span>PROBLEMS</span>
      </div>

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
          Practice Problems
        </h1>

        <p className="mt-2 max-w-2xl text-xs leading-5 text-[var(--text-secondary)] sm:text-sm sm:leading-6">
          Master Python algorithms and PostgreSQL query techniques
          with curated coding challenges designed for practical
          problem-solving.
        </p>
      </div>
    </section>
  );
};

export default QuestionsHeader;
