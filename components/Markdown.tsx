import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({
  children,
  chat = false,
}: {
  children: string;
  chat?: boolean;
}) {
  return (
    <div className={`md${chat ? " md-chat" : ""}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
