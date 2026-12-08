exports.removeUselessWords = (removeWords, txt) => {
  var expStr = removeWords.join("|");
  return txt.replace(new RegExp("\\b(" + expStr + ")\\b", "gi"), " ").replace(/\s{2,}/g, " ");
};

exports.searchFromArrayOfObject = (nameKey, prop, myArray) => {
  for (var i = 0; i < myArray.length; i++) {
    if (myArray[Number(i)][String(prop)] === nameKey) {
      return myArray[Number(i)];
    }
  }
};

exports.isEmptyObj = (obj) => {
  if (obj) {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  }
  return true;
};

exports.capitalizeSentence = (phrase) => {
  return phrase
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
