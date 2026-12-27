import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TaskSummary } from "@/components/task-summary";

describe("TaskSummary", () => {
  it("renders status counts and task titles", () => {
    render(
      <TaskSummary
        tasks={[
          { id: "1", title: "Setup Effect API", status: "done" },
          { id: "2", title: "Setup Convex", status: "in_progress" },
          { id: "3", title: "Setup Expo Uniwind", status: "todo" },
        ]}
      />,
    );

    expect(screen.getByText("Task Overview")).toBeInTheDocument();
    expect(screen.getByText("3 total")).toBeInTheDocument();
    expect(screen.getByText("Setup Effect API")).toBeInTheDocument();
    expect(screen.getByText("Setup Convex")).toBeInTheDocument();
    expect(screen.getByText("Setup Expo Uniwind")).toBeInTheDocument();
  });
});
