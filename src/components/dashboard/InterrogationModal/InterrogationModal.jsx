import { useEffect, useState } from "react";
import "./InterrogationModal.css";
import { Button, ProgressBar } from "../../common";

import RarityIcon from "../RarityIcon";
import { cowRarities } from "../../../data/avatarPool";

const TIMER_DURATION_SECONDS = 60;
const ANSWER_LETTERS = ["A", "B", "C", "D"];

function cowLabel(rarity) {
  return cowRarities.find((entry) => entry.rarity === rarity)?.label.split(" (")[0] ?? rarity;
}

/**
 * InterrogationModal
 * Popup shown when the GM interrogates a seated player. Displays a
 * random multiple-choice question with a visual countdown (informational
 * only, per game rules the GM decides what happens on timeout, nothing
 * is auto-triggered). Answering correctly shows a celebration screen;
 * answering incorrectly lets the player choose which cow to forfeit to
 * the herd pool. Both outcomes are logged via the callbacks below.
 *
 * @param {object} props
 * @param {{ id: string, name: string, rarityCounts: object }} props.player - The subject being interrogated.
 * @param {{ id: string, question: string, options: string[], correctIndex: number }} props.question - The question being asked.
 * @param {() => void} props.onClose - Called to dismiss the modal.
 * @param {() => void} props.onCorrect - Called immediately when the correct answer is chosen (before the celebration screen is shown).
 * @param {(rarity: string) => void} props.onWrong - Called with the forfeited rarity once the GM confirms which cow to give up.
 */
function InterrogationModal({ player, question, onClose, onCorrect, onWrong }) {
  const [phase, setPhase] = useState("question"); // "question" | "correct" | "wrongPick" | "wrongDone"
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [selectedForfeitRarity, setSelectedForfeitRarity] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(TIMER_DURATION_SECONDS);

  // Purely visual countdown — per the game rules, nothing auto-triggers
  // on timeout; the GM decides what happens if time runs out.
  useEffect(() => {
    if (phase !== "question" || secondsLeft <= 0) return;
    const timeoutId = setTimeout(() => setSecondsLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearTimeout(timeoutId);
  }, [phase, secondsLeft]);

  if (!player || !question) return null;

  const handleSelectOption = (index) => {
    setSelectedOptionIndex(index);
    if (index === question.correctIndex) {
      onCorrect();
      setPhase("correct");
    } else {
      setPhase("wrongPick");
    }
  };

  const availableRarities = cowRarities.filter(({ rarity }) => (player.rarityCounts[rarity] ?? 0) > 0);

  const handleConfirmForfeit = () => {
    if (!selectedForfeitRarity) return;
    onWrong(selectedForfeitRarity);
    setPhase("wrongDone");
  };

  return (
    <div className="interrogation-modal__overlay" onClick={onClose}>
      <div
        className="interrogation-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Interrogation: ${player.name}`}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="interrogation-modal__header">
          <h2 className="interrogation-modal__title">Interrogation: {player.name}</h2>
          <button type="button" className="interrogation-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        {phase === "question" && (
          <div className="interrogation-modal__body">
            <div className="interrogation-modal__timer-row">
              <ProgressBar
                value={secondsLeft}
                max={TIMER_DURATION_SECONDS}
                label="Time remaining"
                className="interrogation-modal__timer-bar"
              />
              <div className="interrogation-modal__timer-circle">{secondsLeft} S</div>
            </div>

            <div className="interrogation-modal__question-box">{question.question}</div>

            <div className="interrogation-modal__options-grid">
              {question.options.map((option, index) => (
                <button
                  type="button"
                  key={option}
                  className={`interrogation-modal__option ${
                    selectedOptionIndex === index ? "interrogation-modal__option--selected" : ""
                  }`.trim()}
                  onClick={() => handleSelectOption(index)}
                >
                  {ANSWER_LETTERS[index]}) {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "correct" && (
          <div className="interrogation-modal__result">
           
            <h3 className="interrogation-modal__result-title interrogation-modal__result-title--success">
              Interrogation Passed
            </h3>
            <p className="interrogation-modal__result-text">
              {player.name} answered correctly. No cows forfeited.
            </p>
            <Button variant="solid-green" fullWidth onClick={onClose}>
              Continue
            </Button>
          </div>
        )}

        {phase === "wrongPick" && (
          <div className="interrogation-modal__result">
            <h3 className="interrogation-modal__result-title interrogation-modal__result-title--danger">
              Incorrect
            </h3>
            <p className="interrogation-modal__result-text">
              {player.name} must forfeit one cow to the herd pool. Choose which one:
            </p>

            {availableRarities.length === 0 ? (
              <p className="interrogation-modal__result-text">
                {player.name} has no cows left to forfeit.
              </p>
            ) : (
              <div className="interrogation-modal__rarity-grid">
                {availableRarities.map(({ rarity, label }) => {
                  const isSelected = selectedForfeitRarity === rarity;
                  return (
                    <button
                      type="button"
                      key={rarity}
                      className={`interrogation-modal__rarity-option ${
                        isSelected ? "interrogation-modal__rarity-option--selected" : ""
                      }`.trim()}
                      onClick={() => setSelectedForfeitRarity(rarity)}
                    >
                      <RarityIcon rarity={rarity} />
                      <span>{label.split(" (")[0]}</span>
                      <span className="interrogation-modal__rarity-count">
                        {player.rarityCounts[rarity]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <Button
              variant="solid-red"
              fullWidth
              disabled={availableRarities.length > 0 && !selectedForfeitRarity}
              onClick={availableRarities.length === 0 ? onClose : handleConfirmForfeit}
            >
              {availableRarities.length === 0 ? "Close" : "Confirm Forfeit"}
            </Button>
          </div>
        )}

        {phase === "wrongDone" && (
          <div className="interrogation-modal__result">
            <h3 className="interrogation-modal__result-title interrogation-modal__result-title--danger">
              Cow Forfeited
            </h3>
            <p className="interrogation-modal__result-text">
              {player.name} gave up 1 {cowLabel(selectedForfeitRarity)} cow to the herd pool.
            </p>
            <Button variant="solid-red" fullWidth onClick={onClose}>
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default InterrogationModal;