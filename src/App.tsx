import Confetti from "react-confetti";
import "./App.css";
import Ticket from "./components/Ticket";
import { CONFETTI_CONFIG } from "./constants/partyInfo";
import { useConfetti } from "./hooks/useConfetti";
import { useWindowSize } from "./hooks/useWindowSize";

function App() {
  const windowSize = useWindowSize();
  const { showConfetti, triggerConfetti } = useConfetti();

  return (
    <main className="app">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={CONFETTI_CONFIG.numberOfPieces}
          gravity={CONFETTI_CONFIG.gravity}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 50,
            pointerEvents: "none",
          }}
        />
      )}
      <Ticket onTicketClick={triggerConfetti} />
    </main>
  );
}

export default App;
