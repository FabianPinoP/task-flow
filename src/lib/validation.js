export function isValidTaskText(text) {
  return Boolean(text && text.trim().length > 0)
}

export function trimText(text) {
  return text?.trim() ?? ""
}
