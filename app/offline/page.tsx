"use client";
import Cell from "../components/cell";
import { Suspense, useEffect, useState } from "react";
import ResultRow from "../components/resultRow";
import { Icon } from "@iconify/react/dist/iconify.js";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function OfflineGame() {
    const searchParams = useSearchParams();
    const playerOneName = searchParams.get("playerOne")?.trim() || "Player 1";
    const playerTwoName = searchParams.get("playerTwo")?.trim() || "Player 2";
    const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
    const [go, setGo] = useState("circle");
    const [winner, setWinner] = useState(""); // Use state for winner
    const [player1, setPlayer1] = useState(0);
    const [player2, setPlayer2] = useState(0);
    const [draw, setDraw] = useState(0);
    const [winningIndices, setWinningIndices] = useState<number[]>([]);

    function reset_the_variables() {
        setCells(["", "", "", "", "", "", "", "", ""]);
        let turnOn: string;
        if (winner == "Draw!") {
            //console.log("go value : " + go);
            turnOn = go;
        }
        else {
            turnOn = winner;
        }
        setGo(turnOn);
        //setGo(winner);
        setWinner("");
        setWinningIndices([]);
    }
    useEffect(() => {
        let currentWinner = "";
        winningCombos.forEach(combo => {
            if (cells[combo[0]] === cells[combo[1]] && cells[combo[1]] === cells[combo[2]] && cells[combo[0]] !== "") {
                currentWinner = cells[combo[0]];
                setWinningIndices(combo);
            }
        });
        if (currentWinner) {
            // Only set the winner if it has changed
            if (winner !== currentWinner) {
                setWinner(currentWinner);
                if (currentWinner === "circle") {
                    setPlayer1(prev => prev + 1);
                } else if (currentWinner === "cross") {
                    setPlayer2(prev => prev + 1);
                }
            }
        } else if (cells.every(cell => cell !== "") && winner === "") {
            setWinner("Draw!");
            setDraw(prev => prev + 1);
        }
    }, [cells, winner]);

    // useEffect(() => {
    // }, [cells]);
    const handleCellClick = (index: number) => {
        if (cells[index] === "" && !winner) {
            const newCells = [...cells];
            newCells[index] = go;
            setCells(newCells);
            setGo(go === "circle" ? "cross" : "circle");
        }
    };

    return (
        <main className="container game-screen">
            <header className="game-header">
                <Link className="brand-link" href="/">
                    <span className="brand-mark" aria-hidden="true">XO</span>
                    <span>XO Arena</span>
                </Link>
                <span className="mode-tag">Same-screen match</span>
            </header>
            <section className="game-card" aria-label="Same-screen tic-tac-toe game">
                <div className={`message ${winner ? (winner === "Draw!" ? "is-draw" : `is-win ${winner === "circle" ? "is-win-circle" : "is-win-cross"}`) : ""}`} aria-live="polite">
                    <div className="status-copy">
                        <p className="status-eyebrow">{winner ? "Round complete" : "Current turn"}</p>
                        <p className="status-main">
                            {winner
                                ? winner === "Draw!"
                                    ? "It's a draw!"
                                    : <><span className={winner === "circle" ? "circle" : "cross"}>{winner === "circle" ? playerOneName : playerTwoName}</span> wins!</>
                                : <><span className={go === "circle" ? "circle" : "cross"}>{go === "circle" ? playerOneName : playerTwoName}</span>&apos;s turn</>}
                        </p>
                    </div>
                    {winner && (
                        <button className="reset-btn" onClick={reset_the_variables}>
                            Play again
                        </button>
                    )}
                </div>
                <div className="turn-tracker" role="group" aria-label="Players">
                    <div className={`turn-player ${!winner && go === "circle" ? "is-current" : ""}`}>
                        <Icon icon="material-symbols:circle-outline" />
                        <span className="turn-player-name">{playerOneName}</span>
                    </div>
                    <div className={`turn-player ${!winner && go === "cross" ? "is-current" : ""}`}>
                        <Icon icon="maki:cross" />
                        <span className="turn-player-name">{playerTwoName}</span>
                    </div>
                </div>
                <div className="gameboard" role="group" aria-label="Tic-tac-toe board">
                    {cells.map((cell, index) => (
                        <Cell
                            key={index}
                            id={index}
                            cells={cells}
                            roomPlayerOne={"circle"}
                            winner={winner}
                            winningIndices={winningIndices}
                            handleCellClick={handleCellClick}
                        />
                    ))}
                </div>
                <ResultRow
                    player1={player1}
                    player2={player2}
                    draw={draw}
                    playerOneName={playerOneName}
                    playerTwoName={playerTwoName}
                    currentPlayer={go}
                    winner={winner}
                />
            </section>
        </main>
    );
}

export default function Home() {
    return (
        <Suspense fallback={<main className="container game-screen">Loading game...</main>}>
            <OfflineGame />
        </Suspense>
    );
}