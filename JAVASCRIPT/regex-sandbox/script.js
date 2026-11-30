const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");

const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags() {
  let flags = "";
  if (caseInsensitiveFlag.checked) {
    flags += "i";
  }
  if (globalFlag.checked) {
    flags += "g";
  }
  return flags;
}

testButton.addEventListener("click", () => {
  const pattern = regexPattern.value;
  const testStr = stringToTest.textContent;

  const flags = getFlags();
  const regex = new RegExp(pattern, flags);

  let matches;
  if (flags.includes("g")) {
    let html = "";
    let lastIndex = 0;

    matches = [...testStr.matchAll(regex)];
    if (matches.length > 0) {
      matches.forEach((match) => {
        html += testStr.slice(lastIndex, match.index);
        html += `<span class="highlight">${match[0]}</span>`;
        lastIndex = match.index + match[0].length;
      });

      html += testStr.slice(lastIndex);
      stringToTest.innerHTML = html;
      testResult.textContent = matches.map((match) => match[0]).join(", ");
    } else {
      testResult.textContent = "no match";
    }
  } else {
    matches = testStr.match(regex);
    if (matches) {
      stringToTest.innerHTML = testStr.replace(
        matches[0],
        `<span class="highlight">${matches[0]}</span>`,
      );
      testResult.textContent = matches[0];
    } else {
      testResult.textContent = "no match";
    }
  }
});
