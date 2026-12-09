import { Icon } from '@iconify/react';

type CellProps = {
    id: number;
    cells: string[];
    roomPlayerOne: string;
    winner: string;
    winningIndices: number[];
    handleCellClick: (index: number) => void;
    canPlay?: boolean;
}

function Cell({ id, cells, roomPlayerOne, winner, winningIndices, handleCellClick, canPlay = true }: CellProps) {
    const isTaken = Boolean(cells[id]);
    const isCircle = cells[id] === "circle" || cells[id] === roomPlayerOne;
    const isWinningCell = winningIndices.includes(id);
    const isLosingCell = Boolean(winner && winner !== "Draw!" && isTaken && cells[id] !== winner);

    return (
        <button
            type="button"
            className={`square ${isTaken ? (isCircle ? "circle" : "cross") : ""} ${isWinningCell ? "is-winning" : ""} ${isLosingCell ? "is-losing" : ""}`}
            onClick={() => handleCellClick(id)}
            disabled={isTaken || Boolean(winner) || !canPlay}
            aria-label={`Cell ${id + 1}${isTaken ? `, ${isCircle ? "circle" : "cross"}` : ", empty"}`}
        >
            {isTaken && (
                <Icon icon={isCircle ? "material-symbols:circle-outline" : "maki:cross"} />
            )}
        </button>
    );
}

export default Cell;
