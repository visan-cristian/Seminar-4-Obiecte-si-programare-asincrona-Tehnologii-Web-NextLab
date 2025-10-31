function increaseSalary(salaries, percent) {
  if (!Array.isArray(salaries)) {
    throw new Error("Primul parametru trebuie sa fie un array de salarii!");
  }

  if (typeof percent !== "number") {
    throw new Error("Al doilea parametru trebuie sa fie un numar!");
  }

  return salaries.map((salary) => {
    if (typeof salary !== "number") {
      throw new Error("Toate elementele din array trebuie sa fie numere!");
    }
    return salary + (salary * percent) / 100;
  });
}

try {
  const updated = increaseSalary([3000, 4500, 5200], 10);
  console.log("Salariile marite:", updated);

  const invalid = increaseSalary("nu e array", 10);
  console.log(invalid);
} catch (err) {
  console.log("Eroare:", err.message);
}

try {
  const test = increaseSalary([2000, 2500], "10%");
  console.log(test);
} catch (err) {
  console.log("Eroare:", err.message);
}
