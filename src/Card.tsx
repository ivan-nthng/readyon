import { Card as HitoCard, type CardProps as HitoCardProps } from '@hito-ds/react';

export type CardProps = HitoCardProps & {
  /** Insets inside the surface belong to its children in the none mode. */
  padding?: 'default' | 'none';
};

export function Card({ padding = 'default', ...props }: CardProps) {
  return <HitoCard {...props} data-readyon-card-padding={padding} />;
}
