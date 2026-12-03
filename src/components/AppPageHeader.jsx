import { cn } from "@/lib/utils";

/**
 * Page header for the member screens (Oracle, Community, Inbox). It carries the
 * same type and ribbon accent as the public pages, sized for a working screen so
 * it never pushes the app surface itself down the page.
 */
export default function AppPageHeader({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn("mb-5 border-b border-border pb-4", className)}>
      <span aria-hidden="true" className="block h-1 w-9 rounded-full bg-ribbon" />
      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-5 w-5 shrink-0 text-primary" />}
            <h1 className="type-app-title">{title}</h1>
          </div>
          {description && (
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}