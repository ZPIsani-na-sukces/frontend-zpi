import { useSessionExpiredRedirect } from '../../hooks/useSessionExpiredRedirect';

export const SessionGuard = () => {
  useSessionExpiredRedirect();
  return null;
};

