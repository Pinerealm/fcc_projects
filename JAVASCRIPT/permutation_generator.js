function permuteString(string, prefix = "", permutations = []) {
  if (string.length === 0) {
    permutations.push(prefix);
  } else {
    for (let i = 0; i < string.length; i++) {
      const char = string[i];
      const remaining = string.slice(0, i) + string.slice(i + 1);
      permuteString(remaining, prefix + char, permutations);
    }
  }
  return [...new Set(permutations)];
}

permuteString("fcc").forEach((permutation) => console.log(permutation));
