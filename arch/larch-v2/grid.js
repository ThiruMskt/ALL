// Put each project name in a label that sits over its photo
document.querySelectorAll(".grid button").forEach(b => {
  const label = document.createElement("span");
  label.textContent = b.textContent.trim();
  [...b.childNodes].filter(n => n.nodeType === 3).forEach(n => n.remove());
  b.append(label);
});
