const allowedTags = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'UL', 'OL', 'LI', 'P', 'DIV', 'BR'])
const blockedTags = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'SVG', 'MATH'])

export const sanitizeRichText = (value = '') => {
  if (typeof value !== 'string' || !value) return ''

  const parsed = new DOMParser().parseFromString(value, 'text/html')
  const output = document.createElement('div')

  const cleanNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent ?? '')
    if (node.nodeType !== Node.ELEMENT_NODE) return null

    const tag = node.tagName.toUpperCase()
    if (blockedTags.has(tag)) return null

    const children = Array.from(node.childNodes).map(cleanNode).filter(Boolean)
    if (!allowedTags.has(tag)) {
      const fragment = document.createDocumentFragment()
      children.forEach((child) => fragment.append(child))
      return fragment
    }

    const element = document.createElement(tag.toLowerCase())
    children.forEach((child) => element.append(child))
    return element
  }

  Array.from(parsed.body.childNodes)
    .map(cleanNode)
    .filter(Boolean)
    .forEach((node) => output.append(node))

  return output.innerHTML
}
