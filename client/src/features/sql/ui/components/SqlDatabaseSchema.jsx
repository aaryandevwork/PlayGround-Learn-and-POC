/**
 * Renders the sandbox database tables, columns, keys, and foreign-key references.
 */
const SqlDatabaseSchema = ({ schema, schemaLoading, schemaError }) => {
  if (schemaLoading) {
    return (
      <div className="flex items-center justify-center py-10 text-[var(--text-muted)]">
        Loading database schema...
      </div>
    );
  }

  if (schemaError) {
    return (
      <div className="rounded-lg border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-sm text-[var(--color-danger)]">
        {schemaError}
      </div>
    );
  }

  if (!schema || schema.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-[var(--text-muted)]">
        No tables found in this database.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {schema.map((table) => (
        <div
          key={table.name}
          className="overflow-hidden rounded-lg border border-[var(--border-default)]"
        >
          {/* Table name bar */}
          <div className="flex items-center justify-between bg-[var(--bg-muted)] px-4 py-3">
            <h3 className="font-semibold text-[var(--text-primary)]">
              {table.name}
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              {table.columns.length} columns
            </span>
          </div>

          <div className="divide-y divide-[var(--border-default)]">
            {table.columns.map((column) => (
              <div key={column.name} className="px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {column.name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {column.type}
                      {column.maxLength ? `(${column.maxLength})` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {column.isPrimaryKey && (
                      <span className="rounded bg-[var(--bg-info-subtle)] px-2 py-1 text-xs font-medium text-[var(--color-primary)]">
                        PK
                      </span>
                    )}
                    {column.isForeignKey && (
                      <span className="rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-medium text-[var(--color-secondary)]">
                        FK
                      </span>
                    )}
                    {!column.isNullable && (
                      <span className="rounded bg-[var(--bg-warning-subtle)] px-2 py-1 text-xs font-medium text-[var(--color-warning)]">
                        NOT NULL
                      </span>
                    )}
                  </div>
                </div>

                {column.references?.length > 0 && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    References:{" "}
                    {column.references
                      .map((ref) => `${ref.table}.${ref.column}`)
                      .join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SqlDatabaseSchema;
