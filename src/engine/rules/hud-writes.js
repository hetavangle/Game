export function setHudText(node, next) {
  if (node.textContent !== next) node.textContent = next;
}
export function setHudAttribute(node, key, next) {
  if (node && node.getAttribute(key) !== next) node.setAttribute(key, next);
}
export function setHudPercent(node, percent) {
  const next = percent + '%';
  if (node.style.width !== next) node.style.width = next;
}
