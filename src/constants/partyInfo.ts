export interface PartyInfo {
  title: string;
  subtitle: string;
  date: string;
  location: {
    name: string;
    url: string;
  };
  dressCode: string;
  fee: {
    amount: string;
    account: {
      bank: string;
      number: string;
      owner: string;
    };
  };
  message: {
    greeting: string;
    body: string;
    closing: string;
  };
}

export interface SnowflakeConfig {
  left: string;
  duration: number;
  delay: number;
  size: number;
}

export interface ConfettiConfig {
  initialDuration: number;
  clickDuration: number;
  numberOfPieces: number;
  gravity: number;
}

export const PARTY_INFO: PartyInfo = {
  title: "크리스마스 이브 파티",
  subtitle: "함께 즐거운 시간을 보내요",
  date: "2025년 12월 24일 (수) 오후 7시",
  location: {
    name: "위니드플레이스",
    url: "https://naver.me/xSFaf30Y",
  },
  dressCode: "편안한 복장",
  fee: {
    amount: "5만원",
    account: {
      bank: "기업은행",
      number: "576-018679-01-015",
      owner: "이준호",
    },
  },
  message: {
    greeting: "축하합니다~ 🎉",
    body: "털보의 크리스마스 이브 파티에",
    closing: "초대합니다!",
  },
};

export const SNOWFLAKE_COUNT: number = 15;

export const SNOWFLAKE_CONFIG: SnowflakeConfig[] = [
  { left: "10%", duration: 10, delay: 0, size: 18 },
  { left: "20%", duration: 12, delay: 1, size: 16 },
  { left: "30%", duration: 14, delay: 2, size: 20 },
  { left: "40%", duration: 11, delay: 0.5, size: 18 },
  { left: "50%", duration: 13, delay: 1.5, size: 16 },
  { left: "60%", duration: 15, delay: 2.5, size: 20 },
  { left: "70%", duration: 10, delay: 0.3, size: 18 },
  { left: "80%", duration: 12, delay: 1.2, size: 16 },
  { left: "90%", duration: 14, delay: 2.2, size: 20 },
  { left: "15%", duration: 11, delay: 0.8, size: 17 },
  { left: "25%", duration: 13, delay: 1.8, size: 19 },
  { left: "35%", duration: 15, delay: 2.8, size: 16 },
  { left: "45%", duration: 10, delay: 0.2, size: 18 },
  { left: "55%", duration: 12, delay: 1.3, size: 20 },
  { left: "65%", duration: 14, delay: 2.3, size: 17 },
];

export const CONFETTI_CONFIG: ConfettiConfig = {
  initialDuration: 7000,
  clickDuration: 5000,
  numberOfPieces: 200,
  gravity: 0.3,
};
