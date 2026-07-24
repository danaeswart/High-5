import "./RulesPage.css";
import { DashboardLayout } from "../../components/layout";

/**
 * RulesPage
 * Static mission briefing and rulebook page, reachable from the nav
 * rail's book icon. Rendered through the same DashboardLayout shell as
 * the Dashboard and Leaderboard pages, so the nav rail stays visible and
 * the Rulebook item highlights as active.
 *
 * @param {object} props
//  * @param {() => void} [props.onBack] - Called by the "Back to Dashboard" button.
 * @param {string} [props.activeSection] - Currently active nav destination, for the nav rail.
 * @param {(section: string) => void} [props.onNavigate] - Nav item click handler.
 */
function RulesPage({ onBack, activeSection, onNavigate }) {
  const mainContent = (
    <div className="rules-page">
    

      <section className="rules-page__hero">
        <span className="rules-page__eyebrow text-label">Transmission Intercepted</span>
        <h1 className="rules-page__title">You've Been Abducted</h1>
        <p>You wake up dazed aboard an alien trading ship.</p>
        <p>
          Around you, the galaxy's most valuable currency is being bought and sold:{" "}
          <strong>Space Cows</strong>.
        </p>
        <p>
          There's only one way home: trade your way to the top and earn the one ticket
          back to Earth before the ship blasts into hyperspace.
        </p>
        <p className="rules-page__emphasis">There's only one seat.</p>
        <p className="rules-page__emphasis">Trade wisely.</p>
      </section>

      <section className="rules-page__gm">
        <span className="rules-page__eyebrow text-label">Game Master</span>
        <h2 className="rules-page__gm-title">You are the ship's Auditor.</h2>
        <p>
          You run the Exchange. Trigger disasters. Interrogate the traders. And
          manipulate the market.
        </p>
        <p>The players are racing to escape.</p>
        <p className="rules-page__emphasis">You're here to make sure they earn it.</p>
      </section>

      <section className="rules-page__rules">
        <h2 className="rules-page__section-title">Rules</h2>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Starting State</h3>
          <p>
            Every player begins with <strong>4 Blue</strong> + <strong>2 Red</strong> cows.
          </p>
        </div>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Your Turn</h3>
          <ol className="rules-page__steps">
            <li>
              Press the UFO button. LED lights flash and land on a number 1 to 6:
              your move.
            </li>
            <li>Move your player token that many spaces along the track.</li>
            <li>
              Do whatever the space says:
              <ul className="rules-page__sublist">
                <li>
                  <strong>Blank:</strong> cow print pattern only, nothing happens.
                </li>
                <li>
                  <strong>Cow pickup:</strong> collect a cow matching that tier's colour.
                </li>
                <li>
                  <strong>Photoresistor:</strong> triggers a physical sensor, draw an
                  Advantage or Disadvantage card.
                </li>
                <li>
                  <strong>Trade Post:</strong> trade with the Bank instantly, no
                  Interrogation required.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Climbing the Tiers</h3>
          <ul className="rules-page__sublist">
            <li>
              <strong>Tier 1:</strong> collect Blue cows. Toll to climb: 10 Blue.
            </li>
            <li>
              <strong>Tier 2:</strong> collect Red cows. Toll to climb: 6 Red.
            </li>
            <li>
              <strong>Tier 3:</strong> entry toll: 3 Orange cows.
            </li>
          </ul>
          <p>
            Once on Tier 3, you're free to move back down through Tier 2 and Tier 1
            to farm any cow colours you're still missing, then head back up when
            ready.
          </p>
        </div>

        <div className="rules-page__card rules-page__card--accent">
          <h3 className="rules-page__card-title">Escaping (Win Condition)</h3>
          <p>
            Once on Tier 3, banking your escape requires{" "}
            <strong>1 Gold cow + 2 Orange +  3 Red </strong>.
          </p>
          <p className="rules-page__emphasis">
            The first player to bank their full escape combo wins the game.
          </p>
        </div>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Trading Rules</h3>
          <ul className="rules-page__sublist">
            <li>
              <strong>Bank trade at a Trade Post:</strong> instant, no Interrogation
              required.
            </li>
            <li>
              <strong>Bank trade anywhere else / any other time:</strong> must pass
              Interrogation first.
            </li>
            <li>
              <strong>Trading with another player:</strong> always allowed, any
              time, any condition. No Interrogation.
            </li>
          </ul>
        </div>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Bank Rate</h3>
          <ul className="rules-page__rate-list">
            <li>
              <span>Blue → Red</span>
              <span className="rules-page__rate-value">3 : 1</span>
            </li>
            <li>
              <span>Red → Orange</span>
              <span className="rules-page__rate-value">3 : 1</span>
            </li>
            <li>
              <span>Blue → Orange</span>
              <span className="rules-page__rate-value">9 : 1</span>
            </li>
            <li>
              <span>Orange → Gold</span>
              <span className="rules-page__rate-value">3 : 1</span>
            </li>
            <li>
              <span>Red → Gold</span>
              <span className="rules-page__rate-value">9 : 1</span>
            </li>
            <li>
              <span>Blue → Gold</span>
              <span className="rules-page__rate-value">27 : 1</span>
            </li>
          </ul>
        </div>

        <div className="rules-page__card">
          <h3 className="rules-page__card-title">Interrogation</h3>
          <ul className="rules-page__sublist">
            <li>
              Triggered randomly by the Game Master, not tied to a fixed board
              space.
            </li>
            <li>Also required for any Bank trade attempted off a Trade Post.</li>
            <li>
              <strong>Pass:</strong> trade goes through. <strong>Fail:</strong>{" "}
              trade denied, forfeit one cow from the offered stack.
            </li>
          </ul>
        </div>

        <div className="rules-page__card rules-page__card--danger">
          <h3 className="rules-page__card-title">Digital Tower Rumble</h3>
          <p>
            The GM randomly triggers a Tower Rumble event from the dashboard,
            applying an effect to all players at once. Could be good, could be
            bad.
          </p>
          <p className="rules-page__emphasis">(It's probably bad.)</p>
        </div>
      </section>

      <footer className="rules-page__footer">
        <p>Good luck, and may the space odds be ever in your favor.</p>
          <button
    type="button"
    className="rules-page__start-button"
    onClick={() => onNavigate("dashboard")}
  >
    Start Game
  </button>
      </footer>
    </div>
  );

  return (
    <DashboardLayout
      mainContent={mainContent}
      activeSection={activeSection}
      onNavigate={onNavigate}
    />
  );
}

export default RulesPage;