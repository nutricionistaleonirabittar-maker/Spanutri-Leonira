import { createContext, ReactNode, useContext, useState } from "react";
import { SHIFT_OPTIONS, ShiftOption } from "../data/recomendacoes";

export const CARD_SHIFTS = ["Manhã", "Tarde", "Noite"] as const;
export type CardShift = (typeof CARD_SHIFTS)[number];

const SHIFT_TO_OPTION: Record<CardShift, ShiftOption> = {
  Manhã: SHIFT_OPTIONS[0],
  Tarde: SHIFT_OPTIONS[1],
  Noite: SHIFT_OPTIONS[2],
};

const OPTION_TO_SHIFT: Record<ShiftOption, CardShift> = {
  [SHIFT_OPTIONS[0]]: "Manhã",
  [SHIFT_OPTIONS[1]]: "Tarde",
  [SHIFT_OPTIONS[2]]: "Noite",
};

interface ShiftContextValue {
  selectedShift: CardShift | null;
  selectedShiftOption: ShiftOption | null;
  selectShift: (shift: CardShift) => void;
  selectShiftOption: (option: ShiftOption) => void;
  clearShift: () => void;
}

const ShiftContext = createContext<ShiftContextValue | undefined>(undefined);

export function ShiftProvider({ children }: { children: ReactNode }) {
  const [selectedShift, setSelectedShift] = useState<CardShift | null>(null);

  const selectShift = (shift: CardShift) => {
    setSelectedShift(shift);
  };

  const selectShiftOption = (option: ShiftOption) => {
    setSelectedShift(OPTION_TO_SHIFT[option]);
  };

  const clearShift = () => {
    setSelectedShift(null);
  };

  const selectedShiftOption = selectedShift
    ? SHIFT_TO_OPTION[selectedShift]
    : null;

  return (
    <ShiftContext.Provider
      value={{
        selectedShift,
        selectedShiftOption,
        selectShift,
        selectShiftOption,
        clearShift,
      }}
    >
      {children}
    </ShiftContext.Provider>
  );
}

export function useShift() {
  const ctx = useContext(ShiftContext);
  if (!ctx) {
    throw new Error("useShift must be used within a ShiftProvider");
  }
  return ctx;
}
