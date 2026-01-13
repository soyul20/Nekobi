import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * 카드 Props 인터페이스
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * 재사용 가능한 카드 컴포넌트
 */
export const Card = ({ className, children, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-lg bg-card text-card-foreground shadow-lg border border-border',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * 카드 헤더 컴포넌트
 */
export const CardHeader = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * 카드 타이틀 컴포넌트
 */
export const CardTitle = ({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3
      className={cn('text-2xl font-bold leading-none tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  );
};

/**
 * 카드 설명 컴포넌트
 */
export const CardDescription = ({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) => {
  return (
    <p
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    >
      {children}
    </p>
  );
};

/**
 * 카드 콘텐츠 컴포넌트
 */
export const CardContent = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
};

/**
 * 카드 푸터 컴포넌트
 */
export const CardFooter = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
};
