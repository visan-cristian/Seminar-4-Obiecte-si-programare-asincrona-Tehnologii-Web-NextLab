function powerGen() {
  const cache = {};

  const power = (base, exp) => {
    const key = `${base}^${exp}`;

    if (cache[key] !== undefined) {
      console.log(`found ${key}`);
      return cache[key];
    }

    if (exp === 0) {
      cache[key] = 1;
      return 1;
    }
    if (exp === 1) {
      cache[key] = base;
      return base;
    }

    console.log(`calculated ${key}`);
    const result = base * power(base, exp - 1);
    cache[key] = result;

    return result;
  };

  return power;
}

const power = powerGen();

console.log(power(2, 3));
console.log(power(2, 5));
console.log(power(2, 3));
console.log(power(3, 4));
console.log(power(3, 4));
