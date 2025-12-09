import Confetti from "react-confetti";
import { Toaster } from "react-hot-toast";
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
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2000,
          style: {
            background: "#2d2d2d",
            color: "#ffffff",
            borderRadius: "8px",
            fontSize: "14px",
            padding: "12px 16px",
          },
          success: {
            iconTheme: {
              primary: "#4ade80",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
            style: {
              background: "#d32f2f",
            },
          },
        }}
      />
    </main>
  );
}

export default App;
