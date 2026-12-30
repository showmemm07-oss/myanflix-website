"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { CloudOffIcon } from "@/components/system/icons";
import { useLanguage } from "@/lib/context/language-context";
import { useSection } from "@/lib/i18n/sections/define";
import { shellText } from "@/lib/i18n/sections/shell";
import { EmptyState } from "./EmptyState";

/**
 * MARQUEE ERROR STATE: the empty-state layout with a red disc and the
 * cloud-off icon, "Something went wrong" and a white Retry button. Before
 * this existed, API failures silently rendered as empty lists — every failed
 * query should show it.
 *
 * The second line appears only when the caller gives one: not every failure
 * is the connection's fault. For a request that could not reach the server,
 * pass the board's line: `useSection(shellText).errorBody`
 * ("Check your connection and try again.", with real Burmese).
 */
export function ErrorState({
  title,
  description,
  onRetry,
  wayOut,
  framed = false,
  headingLevel,
  className,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
  /** Stands beside Retry: the link out of a full screen without the site's menu. */
  wayOut?: ReactNode;
  framed?: boolean;
  headingLevel?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const { t } = useLanguage();
  const s = useSection(shellText);
  return (
    <div role="alert" className={className}>
      <EmptyState
        icon={CloudOffIcon}
        tone="danger"
        framed={framed}
        headingLevel={headingLevel}
        title={title ?? s.errorTitle}
        description={description}
        action={
          onRetry && (
            <>
              <Button variant="play" size="cta" className="px-7" onClick={onRetry}>
                {t.common.retry}
              </Button>
              {wayOut}
            </>
          )
        }
      />
    </div>
  );
}

/**
 * The error state of something that is most likely there but did not load:
 * MyanFlix is busy or out of reach. What a page shows instead of "not found"
 * unless the server really said so (lib/is-gone.ts).
 */
export function LoadFailed(props: {
  onRetry: () => void;
  wayOut?: ReactNode;
  framed?: boolean;
  headingLevel?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const s = useSection(shellText);
  return <ErrorState title={s.loadFailedTitle} description={s.loadFailedBody} {...props} />;
}
