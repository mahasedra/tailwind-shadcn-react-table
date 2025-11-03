'use client'

import { DataTable } from "@/components/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { useEffect, useState } from "react"

type Client = {
  raisonSociale: string
  forme: string
  comptable: string[]
  cloture: string
  déclarationIS: string
  plaquette: string
  échéanceInterne: string
  validationEC: string
  liasse: string
  paiementIS: string
  guideRevision: string
}

const getRandomBackgroundColor = () => {
  const colors = ["#B3D9F7", "#C6F6D7", "#FFF4A8", "#FECACA", "#D4A5FD"];
  return colors[Math.floor(Math.random() * colors.length)];
};

const getCellStyles = (val: string) => {
  switch (val) {
    case "À faire":
      return { backgroundColor: "#E0E0E0", color: "#000000" };
    case "À déclarer":
      return { backgroundColor: "#B3D9F7", color: "#0056B3" };
    case "Acceptée":
      return { backgroundColor: "#C8E6C9", color: "#388E3C" };
    case "Finalisée":
      return { backgroundColor: "#C8E6C9", color: "#388E3C" };
    case "Rejetée":
      return { backgroundColor: "#F8D7DA", color: "#DC3545" };
    case "Validé":
      return { backgroundColor: "#C8E6C9", color: "#388E3C" };
    case "Ouvert":
      return { backgroundColor: "#D1E7FF", color: "#007BFF" };
    default:
      return {};
  }
};

const columns: ColumnDef<Client>[] = [
  { accessorKey: "raisonSociale", header: "Raison sociale" },
  { accessorKey: "forme", header: "Forme" },
  {
    accessorKey: "comptable", header: "Comptable",
    cell: ({ getValue }) => {
      const comptables = getValue<string[]>(); // Assumes it's an array
      return (
        <div className="flex space-x-2">
          {comptables.map((comptable, index) => {
            const [color, setColor] = useState("#E0E0E0") // couleur par défaut
            useEffect(() => {
              setColor(getRandomBackgroundColor())
            }, [])
            return (
              <span
                key={index}
                style={{ backgroundColor: color }}
                className="px-2 py-1 rounded-full text-xs"
              >
                {comptable}
              </span>
            )
          })}


        </div>
      );
    }
  },
  { accessorKey: "cloture", header: "Clôture", cell: ({ getValue }) => new Date(getValue() as Date).toLocaleDateString() },
  { accessorKey: "échéanceInterne", header: "Échéance interne", cell: ({ getValue }) => new Date(getValue() as Date).toLocaleDateString() },
  {
    accessorKey: "guideRevision",
    header: "Guide de révision",
    cell: ({ getValue }) => {
      const val = getValue<string>();
      const styles = getCellStyles(val); // Utilisation de la fonction générique
      return <span style={styles} className="px-2 py-1 rounded-full">{val}</span>;
    }
  },
  { accessorKey: "validationEC", header: "Validation EC" },
  {
    accessorKey: "liasse",
    header: "Liasse",
    cell: ({ getValue }) => {
      const val = getValue<string>();
      const styles = getCellStyles(val); // Utilisation de la fonction générique
      return <span style={styles} className="px-2 py-1 rounded-full">{val}</span>;
    }
  },
  {
    accessorKey: "paiementIS",
    header: "Paiement IS",
    cell: ({ getValue }) => {
      const val = getValue<string>();
      const styles = getCellStyles(val); // Utilisation de la fonction générique
      return <span style={styles} className="px-2 py-1 rounded-full">{val}</span>;
    }
  },
  {
    accessorKey: "plaquette",
    header: "Plaquette",
    cell: ({ getValue }) => {
      const val = getValue<string>();
      const styles = getCellStyles(val); // Utilisation de la fonction générique
      return <span style={styles} className="px-2 py-1 rounded-full">{val}</span>;
    }
  },
];



const data: Client[] = [
  {
    raisonSociale: "Auguste TECH",
    forme: "SAS",
    comptable: ["AE", "CD", "EF"],
    cloture: "2025-09-30",
    déclarationIS: "À faire",
    plaquette: "Ouvert",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "À faire",
    guideRevision: "À faire"
  },
  {
    raisonSociale: "AH Conseils",
    forme: "SAS",
    comptable: ["MO"],
    cloture: "2025-09-30",
    déclarationIS: "Rejetée",
    plaquette: "Finalisée",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "Rejetée",
    guideRevision: "À déclarer"
  },
  {
    raisonSociale: "Alves Corp",
    forme: "SAS",
    comptable: ["MO"],
    cloture: "2025-09-30",
    déclarationIS: "À faire",
    plaquette: "Ouvert",
    échéanceInterne: "2025-01-15",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "Rejetée",
    guideRevision: "À déclarer"
  },
  {
    raisonSociale: "Ar(T) Studio",
    forme: "SAS",
    comptable: ["AE", "CD"],
    cloture: "2025-09-30",
    déclarationIS: "À déclarer",
    plaquette: "Ouvert",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "À faire",
    guideRevision: "À faire"
  },
  {
    raisonSociale: "Axxion",
    forme: "SAS",
    comptable: ["AB"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  },
  {
    raisonSociale: "Aquaparc de Palaiseau",
    forme: "SAS",
    comptable: ["AB"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  },
  {
    raisonSociale: "Auto école du Mont",
    forme: "SAS",
    comptable: ["MO"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  },
  {
    raisonSociale: "Authentique Cuisine",
    forme: "SAS",
    comptable: ["AE", "EF"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  },
  {
    raisonSociale: "Auguste TECH",
    forme: "SAS",
    comptable: ["AE", "CD", "EF"],
    cloture: "2025-09-30",
    déclarationIS: "À faire",
    plaquette: "Ouvert",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "À faire",
    guideRevision: "À faire"
  },
  {
    raisonSociale: "AH Conseils",
    forme: "SAS",
    comptable: ["MO"],
    cloture: "2025-09-30",
    déclarationIS: "Rejetée",
    plaquette: "Finalisée",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "Rejetée",
    guideRevision: "À déclarer"
  },
  {
    raisonSociale: "Alves Corp",
    forme: "SAS",
    comptable: ["MO"],
    cloture: "2025-09-30",
    déclarationIS: "À faire",
    plaquette: "Ouvert",
    échéanceInterne: "2025-01-15",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "Rejetée",
    guideRevision: "À déclarer"
  },
  {
    raisonSociale: "Ar(T) Studio",
    forme: "SAS",
    comptable: ["AE", "CD"],
    cloture: "2025-09-30",
    déclarationIS: "À déclarer",
    plaquette: "Ouvert",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "À faire",
    paiementIS: "À faire",
    guideRevision: "À faire"
  },
  {
    raisonSociale: "Axxion",
    forme: "SAS",
    comptable: ["AB"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  },
  {
    raisonSociale: "Aquaparc de Palaiseau",
    forme: "SAS",
    comptable: ["AB"],
    cloture: "2025-09-30",
    déclarationIS: "Acceptée",
    plaquette: "Validé",
    échéanceInterne: "2025-09-30",
    validationEC: "-",
    liasse: "Acceptée",
    paiementIS: "Finalisée",
    guideRevision: "Acceptée"
  }
];



export default function MyTable() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold mb-4">Liste des clients</h1>
      <DataTable columns={columns} data={data} />
    </main>
  )
}
