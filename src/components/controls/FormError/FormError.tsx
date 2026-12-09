import { clsx } from 'clsx';
import type { FC, PropsWithChildren } from 'react';

import styles from './FormError.module.css';

interface Props extends PropsWithChildren {
    className?: string;
}

export const FormError: FC<Props> = ({ children, className }) => {
    if (!children) return null;

    return <p className={clsx(styles.root, className)}>{children}</p>;
};
