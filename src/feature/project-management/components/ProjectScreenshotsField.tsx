import { useState } from "react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import type { ProjectAsset } from "@/api/projects/schema.ts";
import { ProjectImageInput } from "@/feature/project-management/components/ProjectImageInput.tsx";

/** Entspricht MAX_ALT_TEXT_LENGTH im ProjectAssetService der API */
export const MAX_SCREENSHOT_ALT_TEXT_LENGTH = 150;

/** Zugeschnittener Screenshot, der erst beim Speichern hochgeladen wird */
export interface PendingScreenshot {
  localId: string;
  blob: Blob;
  fileName: string;
  previewUrl: string;
  altText: string;
}

interface Props {
  screenshots: ProjectAsset[];
  pending: PendingScreenshot[];
  disabled: boolean;
  onAdd: (blob: Blob, fileName: string) => void;
  onRemoveExisting: (assetId: string) => void;
  onRemovePending: (localId: string) => void;
  onAltTextChange: (localId: string, altText: string) => void;
}

export function ProjectScreenshotsField({
  screenshots,
  pending,
  disabled,
  onAdd,
  onRemoveExisting,
  onRemovePending,
  onAltTextChange,
}: Props) {
  // Neuer Key nach jedem Zuschnitt setzt die Dropzone zurück, damit direkt der nächste Screenshot folgen kann.
  const [inputKey, setInputKey] = useState(0);
  const isEmpty = screenshots.length === 0 && pending.length === 0;

  return (
    <div className="space-y-3">
      {isEmpty && (
        <p className="text-muted-foreground text-xs">
          Noch keine Screenshots. Sie erscheinen im Portfolio als Karussell auf der Projektseite.
        </p>
      )}

      {!isEmpty && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {screenshots.map((screenshot, index) => (
            <li key={screenshot.id} className="space-y-2 rounded-lg border p-2">
              <img
                src={screenshot.url}
                alt={screenshot.alt ?? `Screenshot ${index + 1}`}
                className="aspect-video w-full rounded-md bg-muted object-contain"
              />
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-muted-foreground text-xs">
                  {screenshot.alt ?? "Kein Alt-Text"}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={disabled}
                  onClick={() => onRemoveExisting(screenshot.id)}
                >
                  <XIcon className="size-4" />
                  Entfernen
                </Button>
              </div>
            </li>
          ))}

          {pending.map((screenshot) => (
            <li key={screenshot.localId} className="space-y-2 rounded-lg border border-dashed p-2">
              <img
                src={screenshot.previewUrl}
                alt={screenshot.altText || "Neuer Screenshot"}
                className="aspect-video w-full rounded-md bg-muted object-contain"
              />
              <Input
                aria-label="Alt-Text"
                placeholder="Alt-Text (optional)"
                maxLength={MAX_SCREENSHOT_ALT_TEXT_LENGTH}
                value={screenshot.altText}
                disabled={disabled}
                onChange={(event) => onAltTextChange(screenshot.localId, event.target.value)}
              />
              <div className="flex items-center justify-between gap-2">
                <p className="text-muted-foreground text-xs">Wird beim Speichern hochgeladen</p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={disabled}
                  onClick={() => onRemovePending(screenshot.localId)}
                >
                  <XIcon className="size-4" />
                  Verwerfen
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ProjectImageInput
        key={inputKey}
        type="screenshot"
        currentUrl={null}
        disabled={disabled}
        onSelect={(blob, fileName) => {
          onAdd(blob, fileName);
          setInputKey((previous) => previous + 1);
        }}
        onClear={() => {}}
      />
    </div>
  );
}
