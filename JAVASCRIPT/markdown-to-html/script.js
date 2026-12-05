const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

const convertMarkdown = () => {
  let html;
  const markdownText = markdownInput.value;
  const headersRegex = /^\s*(#{1,3})\s+(.*)$/gm;
  const boldRegex = /(\*\*|__)(.+?)\1/g;
  const italicRegex = /(\*|_)(.+?)\1/g;

  const imagesRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  const linksRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const quotesRegex = /^\s*>\s+(.*)$/gm;

  // Convert headers to HTML
  html = markdownText.replace(headersRegex, (match, hashes, content) => {
    const level = hashes.length;
    return `<h${level}>${content}</h${level}>`;
  });

  // Convert bold text to HTML
  html = html.replace(boldRegex, "<strong>$2</strong>");

  // Convert italic text to HTML
  html = html.replace(italicRegex, "<em>$2</em>");

  // Convert images to HTML
  html = html.replace(imagesRegex, '<img src="$2" alt="$1">');

  // Convert links to HTML
  html = html.replace(linksRegex, '<a href="$2">$1</a>');

  // Convert quotes to HTML
  html = html.replace(quotesRegex, "<blockquote>$1</blockquote>");

  // Update the HTML output
  htmlOutput.textContent = html;
  preview.innerHTML = html;

  return html;
};

markdownInput.addEventListener("input", convertMarkdown);
