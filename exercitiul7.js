function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }

  return clonedObj;
}

const original = {
  name: "Dan",
  age: 30,
  skills: ["JS", "Python"],
  address: {
    city: "Bucuresti",
    country: "Romania",
  },
};

const copy = deepClone(original);

copy.name = "Elena";
copy.skills.push("Java");
copy.address.city = "Cluj";

console.log("Original:", original);
console.log("Copy:", copy);
