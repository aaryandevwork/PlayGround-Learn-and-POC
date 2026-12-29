
import { performance } from "node:perf_hooks";

const BASE_URL =
  process.env.API_URL || "http://localhost:3000/api/code/python";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YWRmNjY5M2EwMzQ4OWYzYzI5YzQxOGIiLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTc5ODU2NTc5MSwiZXhwIjoxNzk4NTY2NjkxfQ.KGl0cd4PAV3Y9mwVT-YEoKT1eaxHT3vECaSOcfmBwRw";

const CONCURRENCY = 10;
const DURATION_SECONDS = 10;

const REQUEST_BODY = {
  code: "print('Hello World')",
  input: "",
};

if (!TOKEN) {
  console.error("ERROR: ACCESS_TOKEN environment variable is missing.");
  process.exit(1);
}

if (!Number.isInteger(CONCURRENCY) || CONCURRENCY < 1) {
  throw new Error("CONCURRENCY must be a positive integer.");
}

const results = [];
let totalRequests = 0;
let running = true;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeRequest() {
  const start = performance.now();

  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(REQUEST_BODY),
    });

    await response.text();

    const latency = performance.now() - start;

    results.push({
      latency,
      status: response.status,
      success: response.ok,
      error: null,
    });
  } catch (error) {
    results.push({
      latency: performance.now() - start,
      status: 0,
      success: false,
      error: error.message,
    });
  }

  totalRequests++;
}

async function worker() {
  while (running) {
    await makeRequest();
  }
}

function percentile(values, p) {
  if (!values.length) return 0;

  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil((p / 100) * sorted.length) - 1;

  return sorted[Math.max(0, index)];
}

async function runTest() {
  console.log("\n========== PYTHON LOAD TEST ==========");
  console.log(`URL: ${BASE_URL}`);
  console.log(`Concurrency: ${CONCURRENCY}`);
  console.log(`Duration: ${DURATION_SECONDS}s`);
  console.log("======================================\n");

  const startTime = performance.now();

  const workers = Array.from(
    { length: CONCURRENCY },
    () => worker()
  );

  await sleep(DURATION_SECONDS * 1000);
  running = false;

  await Promise.all(workers);

  const totalTime = (performance.now() - startTime) / 1000;

  const successful = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  const latencies = results.map((r) => r.latency);

  const average = latencies.length
    ? latencies.reduce((sum, value) => sum + value, 0) /
      latencies.length
    : 0;

  console.log("\n========== RESULTS ==========");
  console.log(`Total requests: ${totalRequests}`);
  console.log(`Successful: ${successful.length}`);
  console.log(`Failed: ${failed.length}`);
  console.log(`Actual duration: ${totalTime.toFixed(2)}s`);

  console.log("\n---------- LATENCY ----------");
  console.log(`Average: ${average.toFixed(2)} ms`);
  console.log(`P50: ${percentile(latencies, 50).toFixed(2)} ms`);
  console.log(`P95: ${percentile(latencies, 95).toFixed(2)} ms`);
  console.log(`Max: ${Math.max(0, ...latencies).toFixed(2)} ms`);

  console.log("\n---------- HTTP STATUS ----------");

  const statusCounts = {};

  for (const result of results) {
    const key = result.status || "Network Error";
    statusCounts[key] = (statusCounts[key] || 0) + 1;
  }

  console.table(statusCounts);

  console.log("==============================\n");
}

runTest().catch((error) => {
  console.error("Load test failed:", error);
  process.exitCode = 1;
});
