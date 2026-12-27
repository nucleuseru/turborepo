import { render, screen } from "@testing-library/react-native";

import { TaskCard } from "@/components/task-card";

describe("TaskCard", () => {
  it("renders the task title and localized status label", async () => {
    await render(<TaskCard title="Ship mobile app" status="in_progress" />);

    expect(screen.getByText("Ship mobile app")).toBeTruthy();
    expect(screen.getByText("In progress")).toBeTruthy();
  });
});
