import { forwardRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";

interface Props {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  disabled?: boolean;
}

/**
 * Markdown-Eingabe für die Projektbeschreibung mit Vorschau. Das Portfolio rendert
 * denselben Markdown-Dialekt (react-markdown + GFM), Roh-HTML wird dort verworfen.
 */
export const ProjectDescriptionField = forwardRef<HTMLTextAreaElement, Props>(
  ({ id, value, onChange, onBlur, disabled }, ref) => {
    return (
      <Tabs defaultValue="write" className="space-y-2">
        <TabsList className="h-8">
          <TabsTrigger value="write" className="text-xs">Schreiben</TabsTrigger>
          <TabsTrigger value="preview" className="text-xs">Vorschau</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="mt-0 space-y-1.5">
          <Textarea
            ref={ref}
            id={id}
            rows={8}
            value={value}
            disabled={disabled}
            onChange={(event) => onChange(event.target.value)}
            onBlur={onBlur}
            className="font-mono text-sm"
            spellCheck
          />
          <p className="text-muted-foreground text-xs">
            Markdown: <code>## Überschrift</code>, <code>**fett**</code>, <code>*kursiv*</code>,{" "}
            <code>- Liste</code>, <code>[Text](https://…)</code>. Leerzeile = neuer Absatz.
          </p>
        </TabsContent>

        <TabsContent value="preview" className="mt-0">
          <div className="prose prose-sm dark:prose-invert min-h-[12rem] max-w-none rounded-md border px-3 py-2">
            {value.trim() !== "" ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]} skipHtml>
                {value}
              </ReactMarkdown>
            ) : (
              <p className="text-muted-foreground italic">Noch keine Beschreibung.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    );
  },
);
ProjectDescriptionField.displayName = "ProjectDescriptionField";
