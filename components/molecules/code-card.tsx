import { CopyButton } from "@/components/atoms/copy-button"

export type CodeValue = string | boolean | string[] | { [key: string]: CodeValue }

type TokenKind = "keyword" | "key" | "string" | "plain"
type Token = { kind: TokenKind; text: string }
type Line = Token[]

const INDENT = "  "

const tokenColors: Record<TokenKind, string | undefined> = {
  keyword: "text-[var(--code-keyword)]",
  key: "text-[var(--code-key)]",
  string: "text-[var(--code-string)]",
  plain: undefined,
}

const plain = (text: string): Token => ({ kind: "plain", text })
const string = (text: string): Token => ({ kind: "string", text: JSON.stringify(text) })

function valueLines(value: CodeValue, depth: number): Line[] {
  if (typeof value === "string") return [[string(value)]]
  if (typeof value === "boolean") return [[{ kind: "keyword", text: String(value) }]]
  if (Array.isArray(value)) {
    const items = value.flatMap((item, i) => (i === 0 ? [string(item)] : [plain(", "), string(item)]))
    return [[plain("["), ...items, plain("]")]]
  }

  const lines: Line[] = [[plain("{")]]
  for (const [key, child] of Object.entries(value)) {
    const [first, ...rest] = valueLines(child, depth + 1)
    const block = [
      [plain(INDENT.repeat(depth + 1)), { kind: "key" as const, text: key }, plain(": "), ...first],
      ...rest,
    ]
    block[block.length - 1].push(plain(","))
    lines.push(...block)
  }
  lines.push([plain(`${INDENT.repeat(depth)}}`)])
  return lines
}

type CodeCardProps = {
  filename: string
  /** Name of the constant the object is assigned to. */
  name: string
  value: { [key: string]: CodeValue }
}

/** Read-only code block that prints a plain object as highlighted TypeScript. */
export function CodeCard({ filename, name, value }: CodeCardProps) {
  const [first, ...rest] = valueLines(value, 0)
  const lines: Line[] = [
    [{ kind: "keyword", text: "const" }, plain(` ${name} = `), ...first],
    ...rest,
  ]
  const source = lines.map(line => line.map(token => token.text).join("")).join("\n")

  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border border-border bg-muted">
      <figcaption className="flex items-center justify-between border-b border-border py-1.5 pl-4 pr-2 font-mono text-xs text-muted-foreground">
        {filename}
        <CopyButton text={source} label="Copy code" />
      </figcaption>
      <pre className="whitespace-pre-wrap py-4 pl-4 pr-2 font-mono text-xs leading-6">
        <code>
          {lines.map((line, i) => (
            // Hanging indent, so a line that wraps on a phone still reads as one line.
            <span key={i} className="block pl-[6ch] -indent-[6ch] [overflow-wrap:anywhere]">
              {line.map((token, j) => (
                <span key={j} className={tokenColors[token.kind]}>
                  {token.text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
