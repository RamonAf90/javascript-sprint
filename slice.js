function extractContent(content, start, end) {

  if (start === '' && end === '') {
    return Array.isArray(content) ? [] : content;
  }

  if (Array.isArray(content)) {
    let startIndex = start ? content.indexOf(start) : 0;
    let endIndex = end ? content.indexOf(end) : content.length - 1;

    if (startIndex === -1) startIndex = 0;
    if (endIndex === -1) endIndex = content.length - 1;

    return content.slice(startIndex, endIndex + 1);
  }

  if (typeof content === 'string') {
    let startIndex;
    let startFound = false;
    if (start === '') {
      startIndex = 0;
      startFound = true;
    } else {
      const idx = content.indexOf(start);
      if (idx === -1) {
        startIndex = content.length - 1;
        startFound = false;
      } else {
        startIndex = idx;
        startFound = true;
      }
    }

    let endIndex;
    if (end === '') {
      endIndex = content.length - 1;
    } else {
      const searchFrom = startFound ? startIndex + start.length : startIndex;
      const idx2 = content.indexOf(end, searchFrom);
      if (idx2 === -1) {
        endIndex = content.length - 1;
      } else {
        endIndex = idx2;
      }
    }

    return content.slice(startIndex, endIndex + 1);
  }

  return undefined;
}



const blogPosts = ['post1', 'post2', 'post3', 'post4', 'post5'];
const blogPost = 'The big brown fox';

console.log(extractContent(blogPosts, 'post2', 'post4'));
console.log(extractContent(blogPosts, '', ''));
console.log(extractContent(blogPost, '', ''));
console.log(extractContent(blogPost, 'b', 'b'));
console.log(extractContent(blogPost, 'big', 'fox'));
console.log(extractContent(blogPost, '', 'brown'));
console.log(extractContent(blogPost, 'jump', ''));