// getElementsByTag
function getElementsByTag(tag) {
  return document.getElementsByTagName(tag);
}

// getElementsByClassName
function getElementsByClassName(className) {
  return document.getElementsByClassName(className);
}

// getElementById
function getElementById(id) {
  const element = document.getElementById(id);
  return element || undefined; // Return undefined if not found
}

// getElementsByAttribute
function getElementsByAttribute(attrName, attrValue) {
  if (attrValue !== undefined) {
    return document.querySelectorAll(`[${attrName}="${attrValue}"]`);
  } else {
    return document.querySelectorAll(`[${attrName}]`);
  }
}
