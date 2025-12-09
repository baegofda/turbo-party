import { SNOWFLAKE_CONFIG } from "../constants/partyInfo";
import "./Snowflakes.css";

const Snowflakes = () => {
  return (
    <div className="snow-container" role="presentation" aria-hidden="true">
      {SNOWFLAKE_CONFIG.map((config, index) => (
        <div
          key={index}
          className="snowflake"
          style={{
            left: config.left,
            animationDuration: `${config.duration}s`,
            animationDelay: `${config.delay}s`,
            fontSize: `${config.size}px`,
          }}
          aria-hidden="true"
        >
          ❄
        </div>
      ))}
    </div>
  );
};

export default Snowflakes;
