//   5  + 4 + 3 + 2 + 1  = 15

function sommedeN(n) {
  var result = 0;

  while (n > 0) {
    result = result + n;

    n--;
  }

  return result;
}

function factorielleDeN(n) {
  var result = 1;

  while (n > 0) {
    result = result * n;

    n--;
  }

  return result;
}

function répéterChaîne(chaîne, nombre) {
  var result = "";

  while (nombre > 0) {
    result = result + chaîne;

    nombre--;
  }
  return result;
}

// 3  4 5 6    7

function sommeMinÀMax(minimum, maximum) {
  var result = 0;

  while (minimum < maximum) {
    result = result + minimum;
    minimum++;
  }
  return result;
}

function produitMinÀMax(minimum, maximum) {
  var result = 1;

  while (minimum < maximum) {
    result = result * minimum;

    minimum++;
  }

  return result;
}

