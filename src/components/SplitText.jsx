/**
 * Splits copy into masked word spans so GSAP can reveal each word.
 * Each word's animated inner span carries `data-split-word`.
 * Text stays in the accessibility tree; only the visual masks are decorative.
 */
export default function SplitText({ lines, as: Tag = 'span', className = '', lineClassName = '' }) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span className={`mask-line ${lineClassName}`} key={`${line}-${i}`}>
          {line.split(' ').map((word, j) => (
            <span className="mask-word" key={`${word}-${j}`}>
              <span data-split-word>
                {word}
                {j < line.split(' ').length - 1 ? '\u00A0' : ''}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
