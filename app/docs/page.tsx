import fs from "fs";
import path from "path";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import Link from "next/link";

function getHeadings(source: string) {
  const regex = /^(#+)\s+(.*)$/gm;
  const headings = [];
  let match;
  while ((match = regex.exec(source)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    if (level >= 2 && level <= 3) {
      headings.push({ text, level, id });
    }
  }
  return headings;
}

export default async function DocsPage() {
  const filePath = path.join(process.cwd(), "content", "docs.md");
  const content = fs.readFileSync(filePath, "utf8");
  const headings = getHeadings(content);

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-12 flex flex-col md:flex-row gap-12 min-h-screen">
      <main className="flex-1 min-w-0">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug]}
          components={{
            h1: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"h1">) => (
              <h1
                className="text-4xl font-extrabold text-coffee-dark mb-8 border-b-2 border-milk-dark pb-4"
                {...props}
              >
                {children}
              </h1>
            ),

            h2: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"h2">) => (
              <h2
                className="text-3xl font-bold text-coffee-dark mt-12 mb-6 flex items-center gap-2 scroll-mt-24 group"
                {...props}
              >
                {children}
              </h2>
            ),

            h3: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"h3">) => (
              <h3
                className="text-2xl font-bold text-coffee mt-8 mb-4 scroll-mt-24"
                {...props}
              >
                {children}
              </h3>
            ),

            h4: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"h4">) => (
              <h4
                className="text-xl font-bold text-coffee-dark mt-6 mb-2"
                {...props}
              >
                {children}
              </h4>
            ),

            h5: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"h5">) => (
              <h5
                className="text-lg font-bold text-coffee mt-6 mb-2 border-b border-milk-dark inline-block pr-4"
                {...props}
              >
                {children}
              </h5>
            ),

            p: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"p">) => (
              <p className="mb-4 text-coffee leading-relaxed" {...props}>
                {children}
              </p>
            ),

            ul: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"ul">) => (
              <ul
                className="list-disc list-inside mb-4 text-coffee pl-4"
                {...props}
              >
                {children}
              </ul>
            ),

            ol: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"ol">) => (
              <ol
                className="list-decimal list-inside mb-4 text-coffee pl-4"
                {...props}
              >
                {children}
              </ol>
            ),

            code: ({
              className,
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"code">) => {
              const match = /language-(\w+)/.exec(className || "");
              const isInline = !match && !String(children).includes("\n");

              if (isInline) {
                return (
                  <code
                    className="bg-milk-cream px-1.5 py-0.5 rounded text-coffee-dark font-mono text-sm border border-milk-dark mx-1"
                    {...props}
                  >
                    {children}
                  </code>
                );
              }
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },

            pre: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"pre">) => (
              <div className="bg-coffee-dark text-milk rounded-lg p-4 font-mono text-sm overflow-x-auto shadow-inner my-6 border border-coffee">
                <pre {...props}>{children}</pre>
              </div>
            ),

            blockquote: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"blockquote">) => {
              const childrenArray = React.Children.toArray(children);
              const firstChild = childrenArray[0] as
                | React.ReactElement<{ children?: React.ReactNode }>
                | undefined;
              let text = "";

              if (firstChild?.props?.children) {
                if (Array.isArray(firstChild.props.children)) {
                  text = firstChild.props.children.map(String).join("");
                } else {
                  text = String(firstChild.props.children);
                }
              }

              if (text.includes("[!TIP]")) {
                return (
                  <div className="bg-milk-cream border-l-4 border-coffee p-4 my-6 rounded-r-lg shadow-sm">
                    <div className="flex items-center gap-2 mb-2 font-bold text-coffee-dark">
                      <span>💡</span> TIP
                    </div>
                    <div className="text-coffee-light pl-1">{children}</div>
                  </div>
                );
              }

              return (
                <blockquote
                  className="border-l-4 border-milk-dark pl-4 italic text-coffee-light my-4"
                  {...props}
                >
                  {children}
                </blockquote>
              );
            },

            img: ({ alt, ...props }: React.ComponentPropsWithoutRef<"img">) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="max-w-full h-auto rounded-xl border-2 border-coffee my-4"
                alt={alt || "image"}
                {...props}
              />
            ),

            table: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"table">) => (
              <div className="overflow-x-auto rounded-lg border border-milk-dark mb-8">
                <table className="w-full text-left text-sm" {...props}>
                  {children}
                </table>
              </div>
            ),
            thead: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"thead">) => (
              <thead className="bg-coffee text-milk" {...props}>
                {children}
              </thead>
            ),
            tbody: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"tbody">) => (
              <tbody
                className="bg-white text-coffee divide-y divide-milk-dark"
                {...props}
              >
                {children}
              </tbody>
            ),
            tr: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"tr">) => (
              <tr className="" {...props}>
                {children}
              </tr>
            ),
            th: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"th">) => (
              <th className="p-3 font-bold" {...props}>
                {children}
              </th>
            ),
            td: ({
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"td">) => (
              <td className="p-3" {...props}>
                {children}
              </td>
            ),

            a: ({
              href,
              children,
              ...props
            }: React.ComponentPropsWithoutRef<"a">) => (
              <a
                href={href}
                className="text-blue-600 hover:underline decoration-2 font-medium"
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel={href?.startsWith("http") ? "noreferrer" : undefined}
                {...props}
              >
                {children}
              </a>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </main>

      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-8">
          <h4 className="font-bold text-coffee-dark mb-4 flex items-center gap-2 border-b border-milk-dark pb-2">
            <span>☕</span> On this page
          </h4>
          <nav className="flex flex-col gap-2 max-h-[calc(100vh-100px)] overflow-y-auto pr-2">
            {headings.map((heading, index) => (
              <Link
                key={index}
                href={`#${heading.id}`}
                className={`
                  transition-colors text-sm block
                  ${
                    heading.level === 2
                      ? "text-coffee font-bold hover:text-coffee-dark"
                      : "text-coffee-light pl-4 hover:text-coffee"
                  }
                `}
              >
                {heading.text}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}
