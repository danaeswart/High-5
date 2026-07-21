import { useMemo, useState } from "react";
import "./LeaderboardPage.css";
import { DashboardLayout } from "../../components/layout";
import { Panel, Button, ConfirmModal } from "../../components/common";
import { LeaderboardRow } from "../../components/dashboard";
import { RARITY_VALUES } from "../../data/avatarPool";
import { RefreshIcon } from "../../assets/icons";

function calculateHerdValue(rarityCounts) {
  return Object.entries(rarityCounts).reduce(
    (sum, [rarity, count]) => sum + count * (RARITY_VALUES[rarity] ?? 0),
    0
  );
}

/**
 * LeaderboardPage
 * Standalone screen (reachable via the "Leaderboard" nav destination, or
 * automatically after the GM confirms stopping the game) showing every
 * seated player ranked by Tier first, then by Herd Value as a tiebreaker
 * (cow colours are weighted low-to-high: Yellow < Orange < Blue < Gold).
 * Rankings are computed live from the same `players` data the Dashboard
 * uses, so this page always reflects the current game state whenever the
 * GM opens it. A "Restart Game" button (behind a confirmation prompt)
 * wipes the roster and timer to start a fresh game.
 *
 * @param {object} props
 * @param {Array<{ id: string, name: string, imageSrc?: string, tier: number, tierLabel: string, rarityCounts: object }>} props.players - Currently seated players.
 * @param {() => void} props.onRestartGame - Called once the GM confirms restarting the game.
 * @param {string} [props.activeSection] - Currently active nav destination, for the nav rail.
 * @param {(section: string) => void} [props.onNavigate] - Nav item click handler.
 */
function LeaderboardPage({ players, onRestartGame, activeSection, onNavigate }) {
  const [isRestartConfirmOpen, setIsRestartConfirmOpen] = useState(false);

  const rankedPlayers = useMemo(
    () =>
      [...players]
        .map((player) => ({ ...player, herdValue: calculateHerdValue(player.rarityCounts) }))
        .sort((a, b) => b.tier - a.tier || b.herdValue - a.herdValue),
    [players]
  );

  const handleConfirmRestart = () => {
    onRestartGame();
    setIsRestartConfirmOpen(false);
  };

  const mainContent = (
    <Panel
      title="Leaderboard"
      headerAction={<span className="text-label">Live — updates as the game progresses</span>}
    >
      {rankedPlayers.length === 0 ? (
        <p className="leaderboard-page__empty">
          No players seated yet. Add players from the Dashboard to see rankings here.
        </p>
      ) : (
        <ul className="leaderboard-page__list">
          {rankedPlayers.map((player, index) => (
            <LeaderboardRow
              key={player.id}
              rank={index + 1}
              name={player.name}
              imageSrc={player.imageSrc}
              tierLabel={player.tierLabel}
              rarityCounts={player.rarityCounts}
              herdValue={player.herdValue}
            />
          ))}
        </ul>
      )}
    </Panel>
  );

  const sidebarContent = (
    <Panel title="Game Controls">
      <p className="leaderboard-page__hint">
        Ranked by Tier, then Herd Value (Yellow &lt; Orange &lt; Blue &lt; Gold) as a tiebreaker.
      </p>
      <Button
        variant="solid-red"
        icon={<RefreshIcon />}
        fullWidth
        onClick={() => setIsRestartConfirmOpen(true)}
      >
        Restart Game
      </Button>
    </Panel>
  );

  return (
    <div className="leaderboard-page">
      <DashboardLayout
        mainContent={mainContent}
        sidebarContent={sidebarContent}
        activeSection={activeSection}
        onNavigate={onNavigate}
      />

      {isRestartConfirmOpen && (
        <ConfirmModal
          title="Restart Game?"
          message="This clears every seated player, their cow inventory, and resets the departure timer. This can't be undone."
          confirmLabel="Restart Game"
          confirmVariant="solid-red"
          onConfirm={handleConfirmRestart}
          onCancel={() => setIsRestartConfirmOpen(false)}
        />
      )}
    </div>
  );
}

export default LeaderboardPage;
