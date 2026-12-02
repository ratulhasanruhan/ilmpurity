import { useEffect, useState } from 'react';

/**
 * Minutes and seconds left on a reservation, ticking once a second.
 */
const HoldCountdown = ({
   expiresAt,
   onExpire,
}: {
   expiresAt: string;
   onExpire?: () => void;
}) => {
   const remaining = () =>
      Math.max(
         0,
         Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000),
      );
   const [seconds, setSeconds] = useState(remaining);

   useEffect(() => {
      const timer = window.setInterval(() => {
         const left = Math.max(
            0,
            Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000),
         );

         setSeconds(left);

         if (left === 0) {
            window.clearInterval(timer);
            onExpire?.();
         }
      }, 1000);

      return () => window.clearInterval(timer);
   }, [expiresAt, onExpire]);

   const minutes = Math.floor(seconds / 60);
   const rest = String(seconds % 60).padStart(2, '0');

   return (
      <span role="timer" aria-live="off" className="font-mono tabular-nums">
         {minutes}:{rest}
      </span>
   );
};

export default HoldCountdown;
