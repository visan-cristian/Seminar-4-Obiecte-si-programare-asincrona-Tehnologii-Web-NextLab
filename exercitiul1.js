class Stream {
  #value;
  #nextvalue;

  static #count = 0;

  constructor(value, nextValue) {
    this.#value = value;
    this.#nextvalue = nextValue;
    Stream.#count++;
  }

  get value() {
    return this.#value;
  }

  get next() {
    this.#value = this.#nextvalue(this.#value);
    return this.#value;
  }

  static get count() {
    return Stream.#count;
  }
}

class EvenStream extends Stream {
  constructor(startValue) {
    if (startValue % 2 !== 0) {
      startValue++;
    }
    super(startValue, (value) => value + 2);
  }
}

const evenNumbers = new EvenStream(3);

for (let i = 0; i < 10; i++) {
  console.log(`even[${i}] = ${evenNumbers.next}`);
}

console.log(`Număr total de stream-uri create: ${Stream.count}`);
