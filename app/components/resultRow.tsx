import { Icon } from "@iconify/react";

type ResultRowProps = {
    player1: number;
    player2: number;
    draw: number;
    playerOneName?: string;
    playerTwoName?: string;
    currentPlayer?: string;
    playerOne?: string;
    winner?: string;
}

function ResultRow({
    player1,
    player2,
    draw,
    playerOneName = "Player 1",
    playerTwoName = "Player 2",
    currentPlayer,
    playerOne = "circle",
    winner = "",
}: ResultRowProps) {
    return (
        <div className="result-row" role="group" aria-label="Match score">
            <div className={`score-card score-one ${!winner && currentPlayer === playerOne ? "is-current" : ""}`}>
                <span className="score-symbol"><Icon icon="material-symbols:circle-outline" /></span>
                <span className="score-label">{playerOneName}</span>
                <strong>{player1}</strong>
            </div>
            <div className="score-card score-draw">
                <span className="score-symbol"><Icon icon="f7:infinite" /></span>
                <span className="score-label">Draws</span>
                <strong>{draw}</strong>
            </div>
            <div className={`score-card score-two ${!winner && currentPlayer !== playerOne ? "is-current" : ""}`}>
                <span className="score-symbol"><Icon icon="maki:cross" /></span>
                <span className="score-label">{playerTwoName}</span>
                <strong>{player2}</strong>
            </div>
        </div>
    );
}

export default ResultRow;
