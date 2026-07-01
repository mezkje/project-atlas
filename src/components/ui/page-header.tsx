import { cn } from "@/lib/utils";
import { BodySM, HeadingMD } from "@/components/ui/typography";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

export function PageHeader({ title, description, className, children }: PageHeaderProps) {
  return (
    <header className={cn("mb-10", className)}>
      <HeadingMD as="h1">{title}</HeadingMD>
      {description ? (
        <BodySM className="mt-2 max-w-xl text-text-muted">{description}</BodySM>
      ) : null}
      {children ? <div className="mt-5">{children}</div> : null}
    </header>
  );
}
