
export const compareSqlResults = (actualResult, testCase) => {
  // 1. Compare column names and their order
  const actualColumns = actualResult.fields.map(
    (field) => field.name
  );

  const expectedColumns = testCase.expectedColumns;

  if (JSON.stringify(actualColumns) !== JSON.stringify(expectedColumns)) {
    return {
      passed: false,
      reason: "COLUMN_MISMATCH",
    };
  }

  // 2. Convert PostgreSQL rows into arrays
  const actualRows = actualResult.rows.map((row) =>
    actualColumns.map((column) => row[column])
  );

  const expectedRows = testCase.expectedRows;

  // 3. Compare number of rows
  if (actualRows.length !== expectedRows.length) {
    return {
      passed: false,
      reason: "ROW_COUNT_MISMATCH",
    };
  }

  // 4. Normalize values before comparison
  const normalizeValue = (value) => {
    if (
      typeof value === "number" ||
      (typeof value === "string" && value.trim() !== "" &&
        Number.isFinite(Number(value)))
    ) {
      return Number(value);
    }

    return value;
  };

  const normalizeRows = (rows) =>
    rows.map((row) =>
      row.map(normalizeValue)
    );

  const serializeRows = (rows) =>
    normalizeRows(rows).map((row) => JSON.stringify(row));

  const actual = serializeRows(actualRows);
  const expected = serializeRows(expectedRows);

  // 5. Compare rows
  if (testCase.orderMatters) {
    const matched = actual.every(
      (row, index) => row === expected[index]
    );

    return {
      passed: matched,
      reason: matched ? null : "ROW_MISMATCH",
    };
  }

  // Ignore row order but preserve duplicate rows
  actual.sort();
  expected.sort();

  const matched = actual.every(
    (row, index) => row === expected[index]
  );

  return {
    passed: matched,
    reason: matched ? null : "ROW_MISMATCH",
  };
};
