function extractContent(content, start, end) {

  if (start === '' && end === '') {
    return Array.isArray(content) ? [] : (typeof content === 'string' ? content : undefined);
  }

  if (Array.isArray(content)) {
    if (start === '' || end === '') return [];

    const startIndex = content.indexOf(start);
    const endIndex = content.lastIndexOf(end);

    if (startIndex === -1 || endIndex === -1) return [];
    if (startIndex > endIndex) return [];

    return content.slice(startIndex, endIndex + 1);
  }

  if (typeof content === 'string') {
    if (start === '' && end !== '') {
      const idx = content.indexOf(end);
      if (idx === -1) return '';
      return content.slice(0, idx + 1);
    }

    if (start !== '' && end === '') {
      const sIdx = content.indexOf(start);
      if (sIdx === -1) return '';
      return content.slice(sIdx); 
    }

    if (start !== '' && end !== '') {
      const sIdx = content.indexOf(start);
      if (sIdx === -1) return '';

      const searchFrom = sIdx + start.length;
      const eIdx = content.indexOf(end, searchFrom);

      if (eIdx === -1) {
        if (start === end) {
          return content.slice(sIdx, sIdx + start.length);
        }
        return '';
      }

      return content.slice(sIdx, eIdx + 1);
    }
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