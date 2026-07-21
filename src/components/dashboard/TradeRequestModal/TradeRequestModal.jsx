import { useMemo, useState } from "react";
import "./TradeRequestModal.css";
import { Button, SelectField } from "../../common";
import { CowIcon } from "../../../assets/icons";
import { cowRarities, TRADE_CONVERSIONS } from "../../../data/avatarPool";

function shortLabel(rarity) {
  const entry = cowRarities.find((item) => item.rarity === rarity);
  return entry ? entry.label.split(" (")[0] : rarity;
}

function conversionKey(giveRarity, receiveRarity) {
  return `${giveRarity}->${receiveRarity}`;
}

/**
 * TradeRequestModal
 * Lets the GM trade a player's cows with the bank at the standard rate
 * table (`TRADE_CONVERSIONS`) — any lower rarity can be converted up to
 * any higher rarity, handing back `giveAmount` cows of the lower colour
 * for `receiveAmount` (always 1) of the higher colour, drawn from the
 * available herd pool. Confirming calls `onConfirm`, which applies both
 * sides of the trade via `usePlayerInventory`'s `tradeCows` (so the
 * player's inventory and the derived Available Herd Pool count both
 * update immediately).
 *
 * @param {object} props
 * @param {Array<{ id: string, name: string, rarityCounts: object }>} props.players - Active players to trade for.
 * @param {string} props.initialPlayerId - Player pre-selected from the Interrogation panel's dropdown.
 * @param {Array<{ rarity: string, count: number }>} props.herdPool - Current available herd pool counts, for validating the bank has enough stock.
 * @param {(playerId: string, giveRarity: string, giveAmount: number, receiveRarity: string, receiveAmount: number) => void} props.onConfirm - Called to apply the trade.
 * @param {() => void} props.onClose - Called to dismiss the modal without trading.
 */
function TradeRequestModal({ players, initialPlayerId, herdPool, onConfirm, onClose }) {
  const [playerId, setPlayerId] = useState(initialPlayerId || players[0]?.id || "");
  const [selectedKey, setSelectedKey] = useState(conversionKey(TRADE_CONVERSIONS[0].giveRarity, TRADE_CONVERSIONS[0].receiveRarity));
  const [isReversed, setIsReversed] = useState(false); // ADD THIS

  const player = players.find((entry) => entry.id === playerId) ?? null;
  const conversion =
  TRADE_CONVERSIONS.find((entry) => conversionKey(entry.giveRarity, entry.receiveRarity) === selectedKey) ??
  TRADE_CONVERSIONS[0];

const giveRarity = isReversed ? conversion.receiveRarity : conversion.giveRarity;
const receiveRarity = isReversed ? conversion.giveRarity : conversion.receiveRarity;
const giveAmount = isReversed ? conversion.receiveAmount : conversion.giveAmount;
const receiveAmount = isReversed ? conversion.giveAmount : conversion.receiveAmount;

  const playerOptions = players.map((entry) => ({ value: entry.id, label: entry.name }));
  const convertOptions = TRADE_CONVERSIONS.map((entry) => ({
    value: conversionKey(entry.giveRarity, entry.receiveRarity),
    label: `${shortLabel(entry.giveRarity)} → ${shortLabel(entry.receiveRarity)} (${entry.giveAmount}:1)`,
  }));

  const availableToReceive = herdPool.find((entry) => entry.rarity === receiveRarity)?.count ?? 0;
  const playerHasEnough = (player?.rarityCounts[giveRarity] ?? 0) >= giveAmount;
  const bankHasEnough = availableToReceive >= receiveAmount;
  const canTrade = Boolean(player) && playerHasEnough && bankHasEnough;

  const validationMessage = useMemo(() => {
    if (!player) return "Select a player to trade with.";
    if (!playerHasEnough) {
      return `${player.name} only has ${player.rarityCounts[giveRarity] ?? 0} ${shortLabel(giveRarity)} cow(s).`;
    }
    if (!bankHasEnough) return `The herd pool has no ${shortLabel(receiveRarity)} cows left.`;
    return null;
  }, [player, playerHasEnough, bankHasEnough, giveRarity, receiveRarity]);

  const handleConfirm = () => {
    if (!canTrade) return;
    onConfirm(playerId, giveRarity, giveAmount, receiveRarity, receiveAmount);
  };

  const handleSelectConversion = (key) => {
  setSelectedKey(key);
  setIsReversed(false);
};

  return (
    <div className="trade-request-modal__overlay" onClick={onClose}>
      <div
        className="trade-request-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Trade request"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="trade-request-modal__header">
          <h2 className="trade-request-modal__title">Trade Request</h2>
          <button type="button" className="trade-request-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <SelectField options={playerOptions} value={playerId} onChange={setPlayerId} ariaLabel="Player" />

        <section className="trade-request-modal__bank-rate">
          <span className="text-label">Bank Rate</span>
          <ul className="trade-request-modal__rate-list">
            {TRADE_CONVERSIONS.map((entry) => (
              <li key={conversionKey(entry.giveRarity, entry.receiveRarity)} className="trade-request-modal__rate-row">
                <span className="trade-request-modal__rate-pair">
                  {shortLabel(entry.giveRarity)} → {shortLabel(entry.receiveRarity)}
                </span>
                <span className="trade-request-modal__rate-value">{entry.giveAmount}:1</span>
              </li>
            ))}
          </ul>
        </section>

      <SelectField options={convertOptions} value={selectedKey} onChange={handleSelectConversion} ariaLabel="Convert" />

        <div className="trade-request-modal__row trade-request-modal__row--summary">
          <span className="trade-request-modal__tag" style={{ color: `var(--color-rarity-${giveRarity})` }}>
            {giveAmount} {shortLabel(giveRarity)} Cow
          </span>
          <span className="trade-request-modal__arrow" aria-hidden="true">
  ⇄
          </span> 
          
          <span className="trade-request-modal__tag" style={{ color: `var(--color-rarity-${receiveRarity})` }}>
            {receiveAmount} {shortLabel(receiveRarity)} Cow
          </span>
         
        </div>

         <button
  type="button"
  className="trade-request-modal__swap"
  onClick={() => setIsReversed((prev) => !prev)}
  aria-label="Swap trade direction"
>
  ⇄   swop
</button>

        <p className="trade-request-modal__hint">
          {validationMessage ?? "This trade follows the standard bank exchange rate."}
        </p>

        <div className="trade-request-modal__actions">
          <Button variant="solid-orange" fullWidth onClick={onClose}>
            Decline
          </Button>
          <Button
            variant="solid-green"
            icon={<CowIcon />}
            fullWidth
            disabled={!canTrade}
            onClick={handleConfirm}
          >
            Confirm Trade
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TradeRequestModal;
