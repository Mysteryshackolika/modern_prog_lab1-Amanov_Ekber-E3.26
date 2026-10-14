// 02 UNIONS: make illegal states unrepresentable
interface JobLoose {
    status: "queued" | "running" | "done" | "failed";
    progress?: number;
    accuracy?: number;
    error?: string;
}
const nonsense: JobLoose = { status: "queued", accuracy: 0.99, error: "out of memory" };

type Job =
    | { kind: "queued" }
    | { kind: "running"; progress: number }
    | { kind: "done"; accuracy: number }
    | { kind: "failed"; error: string }
    | { kind: "cancelled"; by: string };

const ok1: Job = { kind: "done", accuracy: 0.93 };
const ok2: Job = { kind: "failed", error: "out of memory" };
// @ts-expect-error  a queued job cannot carry an accuracy
const bad1: Job = { kind: "queued", accuracy: 0.99 };
// @ts-expect-error  a done job must have an accuracy
const bad2: Job = { kind: "done" };
// @ts-expect-error  a running job has no error message
const bad3: Job = { kind: "running", progress: 0.5, error: "?" };

function describe(job: Job): string {
    switch (job.kind) {
        case "queued":
            return "waiting";
        case "running":
            return `running ${Math.round(job.progress * 100)}%`;
        case "done":
            return `done, accuracy ${job.accuracy}`;
        case "failed":
            return `FAILED: ${job.error}`;
        case "cancelled":
            return `cancelled by ${job.by}`;
    }
}