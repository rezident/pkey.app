import { useCallback, useState } from 'react';

export const useTouch = () => {
    const [touched, setTouched] = useState<boolean>(false);
    const touch = useCallback(() => setTouched(true), []);

    return [touched, touch] as const;
};
