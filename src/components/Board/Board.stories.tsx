import type { Meta, StoryObj } from "@storybook/react-vite";
import { Board, BoardCell, BoardRow } from "./Board";

const meta: Meta<typeof Board> = {
  title: "Components/Board",
  component: Board,
};

export default meta;
type Story = StoryObj<typeof meta>;

const COLUMNS = "100px 160px 1fr 100px 100px";

// Deliberately fictional sample data - the component is a split-flap
// departures board, so a departures board is what shows it off.
export const Departures: Story = {
  render: () => (
    <Board
      columns={COLUMNS}
      header={
        <>
          <BoardCell>Time</BoardCell>
          <BoardCell>Service</BoardCell>
          <BoardCell>Destination</BoardCell>
          <BoardCell align="center">Delay</BoardCell>
          <BoardCell align="center">Bay</BoardCell>
        </>
      }
    >
      <BoardRow>
        <BoardCell terminal size="lg">14:05</BoardCell>
        <BoardCell terminal>OR 9633</BoardCell>
        <BoardCell terminal size="sm">Tranquillity Base</BoardCell>
        <BoardCell terminal align="center" tone="good">On time</BoardCell>
        <BoardCell terminal size="lg" align="center">12</BoardCell>
      </BoardRow>
      <BoardRow>
        <BoardCell terminal size="lg">14:12</BoardCell>
        <BoardCell terminal>OR 2641</BoardCell>
        <BoardCell terminal size="sm">Clarke Orbital</BoardCell>
        <BoardCell terminal align="center" tone="warn">+5</BoardCell>
        <BoardCell terminal size="lg" align="center">4</BoardCell>
      </BoardRow>
      <BoardRow dimmed>
        <BoardCell terminal size="lg">14:20</BoardCell>
        <BoardCell terminal>IC 583</BoardCell>
        <BoardCell terminal size="sm">Kepler Station</BoardCell>
        <BoardCell terminal align="center" tone="bad">Cancelled</BoardCell>
        <BoardCell terminal size="lg" align="center">-</BoardCell>
      </BoardRow>
      <BoardRow>
        <BoardCell terminal size="lg">14:35</BoardCell>
        <BoardCell terminal>OR 9541</BoardCell>
        <BoardCell terminal size="sm">Ganymede Deep</BoardCell>
        <BoardCell terminal align="center" tone="bad">+35</BoardCell>
        <BoardCell terminal size="lg" align="center">7</BoardCell>
      </BoardRow>
    </Board>
  ),
};

/**
 * Below the `stackBelow` width each row becomes a card and every cell shows
 * its column name. Narrow the Storybook viewport to see it.
 */
export const Stacked: Story = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Board
        columns="100px 1fr 100px"
        aria-label="Departures"
        header={
          <>
            <BoardCell header>Time</BoardCell>
            <BoardCell header>Destination</BoardCell>
            <BoardCell header align="end">Bay</BoardCell>
          </>
        }
      >
        <BoardRow>
          <BoardCell terminal size="lg" label="Time">14:05</BoardCell>
          <BoardCell label="Destination">Tranquillity Base</BoardCell>
          <BoardCell terminal align="end" label="Bay">12</BoardCell>
        </BoardRow>
        <BoardRow>
          <BoardCell terminal size="lg" label="Time">14:12</BoardCell>
          <BoardCell label="Destination">Clarke Orbital</BoardCell>
          <BoardCell terminal align="end" label="Bay">4</BoardCell>
        </BoardRow>
      </Board>
    </div>
  ),
};
