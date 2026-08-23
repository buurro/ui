import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return (
      <Pagination
        page={page}
        hasNext={page < 5}
        onChange={setPage}
        summary="1,204 results"
      />
    );
  },
};

export const FirstPage: Story = {
  args: { page: 1, hasNext: true, onChange: () => {} },
};
