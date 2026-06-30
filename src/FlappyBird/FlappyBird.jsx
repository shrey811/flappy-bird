import React, { useState, useEffect } from 'react';
import './FlappyBird.css';

const FlappyBird = () => {
    const [birdPosition, setBirdPosition] = useState(250);
    const [gameHasStarted, setGameHasStarted] = useState(false);
    const [pipeHeight, setPipeHeight] = useState(200);
    const [pipeLeft, setPipeLeft] = useState(500);
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);

    const gravity = 4;
    const jumpHeight = 50;
    const pipeWidth = 60;
    const pipeGap = 150;
    const birdSize = 30;
    const birdMarginLeft = 100;

    useEffect(() => {
        let timeId;
        if (gameHasStarted && birdPosition < 500 && !isGameOver) {
            timeId = setInterval(() => {
                setBirdPosition((birdPosition) => birdPosition + gravity);
            }, 24);
        }
        return () => {
            clearInterval(timeId);
        };
    }, [birdPosition, gameHasStarted, isGameOver]);

    useEffect(() => {
        let pipeId;
        if (gameHasStarted && pipeLeft >= -pipeWidth && !isGameOver) {
            pipeId = setInterval(() => {
                setPipeLeft((pipeLeft) => pipeLeft - 5);
            }, 24);

            return () => {
                clearInterval(pipeId);
            };
        } else if (pipeLeft < -pipeWidth) {
            setPipeLeft(500);
            setPipeHeight(Math.floor(Math.random() * (300 - 100 + 1) + 100));
            setScore((score) => score + 1);
        }
    }, [gameHasStarted, pipeLeft, isGameOver]);

    useEffect(() => {
        const hasCollidedWithPipe =
            birdPosition < pipeHeight ||
            birdPosition > pipeHeight + pipeGap;

        const hasCollidedWithGroundOrSky =
            birdPosition >= 500 || birdPosition <= 0;

        if (
            pipeLeft <= birdMarginLeft + birdSize &&
            pipeLeft >= birdMarginLeft - pipeWidth &&
            hasCollidedWithPipe
        ) {
            setIsGameOver(true);
            setGameHasStarted(false);
        }

        if (hasCollidedWithGroundOrSky) {
            setIsGameOver(true);
            setGameHasStarted(false);
        }
    }, [birdPosition, pipeHeight, pipeGap, pipeLeft]);

    const handleJump = () => {
        if (!gameHasStarted && !isGameOver) {
            setGameHasStarted(true);
        }
        let newBirdPosition = birdPosition - jumpHeight;
        if (newBirdPosition < 0) {
            newBirdPosition = 0;
        }
        setBirdPosition(newBirdPosition);
    };

    const handleRestart = () => {
        setIsGameOver(false);
        setBirdPosition(250);
        setPipeLeft(500);
        setScore(0);
    };

    return (
        <div className="page-shell">
            <div className="game-wrapper">
                <div className="game-container" onClick={handleJump}>
                    <div className="sky-overlay" />
                    <div className="cloud cloud-one" />
                    <div className="cloud cloud-two" />
            <div
                className="bird"
                style={{
                    top: birdPosition,
                    left: birdMarginLeft,
                    width: birdSize,
                    height: birdSize,
                    backgroundImage: 'url("data:image/jpeg;base64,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")',
                    backgroundSize: 'cover',
                }}
            />
            <div
                className="pipe pipe-top"
                style={{
                    height: pipeHeight,
                    left: pipeLeft,
                    width: pipeWidth,
                }}
            />
            <div
                className="pipe pipe-bottom"
                style={{
                    height: 500 - pipeHeight - pipeGap,
                    left: pipeLeft,
                    width: pipeWidth,
                    top: pipeHeight + pipeGap,
                }}
            />
                    <div className="ground-strip" />
                    <div className="hud">
                        <span className="score">Score: {score}</span>
                        {!gameHasStarted && !isGameOver && (
                            <span className="hint">Click anywhere to start / jump</span>
                        )}
                    </div>
                    {isGameOver && (
                        <div className="game-over">
                            <div className="game-over-title">Game Over!</div>
                            <div className="game-over-score">Final Score: {score}</div>
                            <button className="restart-button" onClick={handleRestart}>
                                Try Again
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FlappyBird;
