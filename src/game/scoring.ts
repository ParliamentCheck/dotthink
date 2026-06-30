const BASE_POINT = 10;
const FULL_BONUS_SECONDS = 5;
const ZERO_BONUS_SECONDS = 20;
const MAX_BONUS = 50;

export function computeSpeedBonus(elapsedSeconds: number): number {
  if (elapsedSeconds <= FULL_BONUS_SECONDS) return MAX_BONUS;
  if (elapsedSeconds >= ZERO_BONUS_SECONDS) return 0;
  const ratio =
    1 - (elapsedSeconds - FULL_BONUS_SECONDS) / (ZERO_BONUS_SECONDS - FULL_BONUS_SECONDS);
  return Math.round(MAX_BONUS * ratio);
}

export function computeComboMultiplier(combo: number): number {
  return 1 + Math.min(combo, 5) * 0.2;
}

export function computeQuestionScore(elapsedSeconds: number, combo: number): number {
  const bonus = computeSpeedBonus(elapsedSeconds);
  const multiplier = computeComboMultiplier(combo);
  return Math.round((BASE_POINT + bonus) * multiplier);
}

export function computeStars(passCount: number): number {
  if (passCount <= 0) return 3;
  if (passCount <= 2) return 2;
  if (passCount <= 4) return 1;
  return 0;
}
