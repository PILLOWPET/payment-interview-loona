// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const main = async () => {
  const firstEmployee = await prisma.employe.create({
    data: {
      prenom: "John",
      nom: "Doe",
      salaire: 300000,
    },
  });

  const secondEmployee = await prisma.employe.create({
    data: {
      prenom: "Malo",
      nom: "Bide",
      salaire: 200000,
    },
  });

  for (let month = 1; month <= 12; month++) {
    await prisma.bulletin.create({
      data: {
        annee: "2024",
        mois: month.toString(),
        employeId: firstEmployee.id,
        cotisations: {
          createMany: {
            data: [
              {
                libelle: "Prévoyance Tranche A & B & C",
                ordre: 1,
                pourcentage: month > 5 ? -15 : -10,
              },
              {
                libelle: "Retraite",
                ordre: 2,
                pourcentage: month > 3 ? -10 : -5,
              },
              {
                libelle: "CSG",
                ordre: 3,
                pourcentage: month > 10 ? -4 : -3,
              },
              {
                libelle: "Mutuelle",
                ordre: 4,
                pourcentage: month > 8 ? -7 : -6,
              },
            ],
          },
        },
      },
    });
    if (month > 2) {
      await prisma.bulletin.create({
        data: {
          annee: "2024",
          mois: month.toString(),
          employeId: secondEmployee.id,
          cotisations: {
            createMany: {
              data: [
                {
                  libelle: "Prévoyance Tranche A & B",
                  ordre: 1,
                  pourcentage: month > 5 ? -10 : -5,
                },
                {
                  libelle: "Retraite",
                  ordre: 2,
                  pourcentage: month > 3 ? -10 : -5,
                },
                {
                  libelle: "CSG",
                  ordre: 3,
                  pourcentage: month > 10 ? -4 : -3,
                },
                {
                  libelle: "Mutuelle",
                  ordre: 4,
                  pourcentage: month > 8 ? -7 : -6,
                },
              ],
            },
          },
        },
      });
    }
  }
};

main();
