import { useState, useEffect } from 'react';

export function useDeviceDetection() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            // Check screen width (768px is a common breakpoint)
            const isMobileWidth = window.innerWidth < 768;

            // Also check user agent for mobile devices
            const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent
            );

            setIsMobile(isMobileWidth || isMobileUA);
        };

        // Check on mount
        checkDevice();

        // Listen for resize events
        window.addEventListener('resize', checkDevice);

        return () => window.removeEventListener('resize', checkDevice);
    }, []);

    return { isMobile, isDesktop: !isMobile };
}
