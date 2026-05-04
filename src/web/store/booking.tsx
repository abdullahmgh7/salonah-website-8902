import { createContext, useContext, useState, type ReactNode } from "react";
import type { ServiceItem, StaffMember, Salon } from "../data/mock";

interface BookingState {
  salon: Salon | null;
  service: ServiceItem | null;
  staff: StaffMember | null;
  isAnyStaff: boolean;
  date: string;
  time: string;
  showSheet: boolean;
}

interface BookingContextType extends BookingState {
  startBooking: (salon: Salon, service: ServiceItem) => void;
  setStaff: (staff: StaffMember | null) => void;
  setAnyStaff: () => void;
  setDateTime: (date: string, time: string) => void;
  closeSheet: () => void;
  openSheet: () => void;
  reset: () => void;
}

const initial: BookingState = {
  salon: null,
  service: null,
  staff: null,
  isAnyStaff: true,
  date: "",
  time: "",
  showSheet: false,
};

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(initial);

  const startBooking = (salon: Salon, service: ServiceItem) => {
    setState({
      salon,
      service,
      staff: null,
      isAnyStaff: true,
      date: service.nearestDate,
      time: service.nearestTime,
      showSheet: true,
    });
  };

  const setStaff = (staff: StaffMember | null) =>
    setState((s) => ({ ...s, staff, isAnyStaff: false }));

  const setAnyStaff = () =>
    setState((s) => ({ ...s, staff: null, isAnyStaff: true }));

  const setDateTime = (date: string, time: string) =>
    setState((s) => ({ ...s, date, time }));

  const closeSheet = () => setState((s) => ({ ...s, showSheet: false }));
  const openSheet = () => setState((s) => ({ ...s, showSheet: true }));
  const reset = () => setState(initial);

  return (
    <BookingContext.Provider
      value={{ ...state, startBooking, setStaff, setAnyStaff, setDateTime, closeSheet, openSheet, reset }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
