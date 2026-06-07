import { CheckCircle2, Circle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import Warning from "@/assets/icons/warning.svg";
import { cn } from "@/lib/utils";

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface TimelineItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  isChild: boolean;
  isCurrent: boolean;
  icon?: React.ReactNode;
}

const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-4", className)} {...props}>
        {children}
      </div>
    );
  },
);
Timeline.displayName = "Timeline";

const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ className, children, isChild, icon, isCurrent, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("relative pl-8", className)} {...props}>
        <div
          className={cn(
            "absolute left-0  top-1 h-4 w-4 rounded-full   flex items-center justify-center",
            isCurrent && "top-1/2 -translate-y-1/2",
          )}
        >
          {icon}
        </div>
        {!isChild && !isCurrent && (
          <div className="border-l border-primary absolute left-2 top-6 bottom-0" />
        )}
        {children}
      </div>
    );
  },
);
TimelineItem.displayName = "TimelineItem";

export { Timeline, TimelineItem };

export interface TimelineEvent {
  title: string;
  status: "completed" | "in-progress" | "pending";
  query: string;
  disabled: boolean;
  children?: TimelineEvent[];
}

const statusIcons = {
  completed: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  "in-progress": (
    <>
      <Circle className="h-4 w-4 text-primary absolute top-0 right-0 animate-ping" />
      <Circle className="h-4 w-4 text-primary bg-primary rounded-full  absolute top-0 right-0 " />
    </>
  ),
  pending: (
    <Image
      src={Warning.src}
      alt="Warning"
      width={16}
      height={16}
      className="aspect-square"
    />
  ),
};

function renderTimelineItem(
  event: TimelineEvent,
  key: number,
  isChild: boolean,
  current?: string,
  id?: string,
) {
  const isCurrent = current === event.query;
  return (
    <TimelineItem
      key={key}
      icon={isCurrent ? statusIcons["in-progress"] : statusIcons[event.status]}
      isChild={isChild}
      isCurrent={isCurrent}
    >
      <div className={cn("flex items-center justify-between")}>
        {event.disabled ? (
          <span className="cursor-not-allowed">{event.title}</span>
        ) : (
          <Link
            href={{
              query: `form=${event.query}${id ? `&id=${id}` : ""}`,
            }}
            className={`${
              isCurrent &&
              "bg-linear-to-r from-white to-primary/50 w-full rounded-sm py-2"
            } ${isChild && "text-sm"}`}
          >
            {event.title}
          </Link>
        )}
      </div>
      {event.children && (
        <Timeline className="mt-4">
          {event.children.map((value, key) =>
            renderTimelineItem(value, key, !value.children, current, id),
          )}
        </Timeline>
      )}
    </TimelineItem>
  );
}

export function TimeLine({
  events,
  current,
  id,
}: {
  events: TimelineEvent[];
  current?: string;
  id?: string;
}) {
  return (
    <Timeline>
      {events.map((value, key) =>
        renderTimelineItem(value, key, false, current, id),
      )}
    </Timeline>
  );
}
