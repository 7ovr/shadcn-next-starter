const EMPHASIS = /\*\*(\S(?:[^*]*\S)?)\*\*/

// Renders the **starred** words of a plain string as emphasis, so one string can feed the page and its JSON-LD.
export function richText(text: string) {
  let offset = 0
  return text.split(EMPHASIS).map((part, index) => {
    const start = offset
    offset += part.length
    return index % 2 === 1 ? (
      <strong key={start} className="font-medium text-foreground">
        {part}
      </strong>
    ) : (
      part
    )
  })
}

export function plainText(text: string) {
  return text.replaceAll(new RegExp(EMPHASIS, 'g'), '$1')
}
