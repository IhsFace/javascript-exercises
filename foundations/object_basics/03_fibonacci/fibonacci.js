const fibonacci = function (num) {
  if (num <= 0 || Number.isNaN(Number(num))) return "OOPS";

  let sequence = [1, 1];

  for (let i = 1; i < num; i++) {
    sequence.push(sequence[i - 1] + sequence[i]);
  }

  return sequence[num - 1];
};

// Do not edit below this line
module.exports = fibonacci;
