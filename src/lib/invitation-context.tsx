import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Invitation } from './invitation';

const InvitationContext = createContext<{ invitation: Invitation | null; setInvitation: (value: Invitation | null) => void } | null>(null);
export function InvitationProvider({ children }: { children: ReactNode }) {
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  return <InvitationContext.Provider value={{ invitation, setInvitation }}>{children}</InvitationContext.Provider>;
}
export function useInvitation() {
  const context = useContext(InvitationContext);
  if (!context) throw new Error('Invitation provider is required');
  return context;
}
