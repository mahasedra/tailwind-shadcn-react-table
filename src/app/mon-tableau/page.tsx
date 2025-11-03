'use client'

import { DataTable } from "@/components/data-table"
import type { ColumnDef } from "@tanstack/react-table"

type Client = {
  raisonSociale: string
  forme: string
  comptable: string
  cloture: string
  declarationIS: string
  plaquette: string
}

const columns: ColumnDef<Client>[] = [
  { accessorKey: "raisonSociale", header: "Raison sociale" },
  { accessorKey: "forme", header: "Forme" },
  { accessorKey: "comptable", header: "Comptable" },
  { accessorKey: "cloture", header: "Clôture" },
  { accessorKey: "declarationIS", header: "Déclaration IS" },
  {
    accessorKey: "plaquette",
    header: "Plaquette",
    cell: ({ getValue }) => {
      const val = getValue<string>()
      const color =
        val === "Validé" ? "text-green-600 font-semibold" :
        val === "Rejetée" ? "text-red-600 font-semibold" :
        "text-gray-500"
      return <span className={color}>{val}</span>
    }
  }
]

const data: Client[] = [
  { raisonSociale: "Auguste TECH", forme: "SAS", comptable: "AE", cloture: "30/09/2025", declarationIS: "À faire", plaquette: "Ouvert" },
  { raisonSociale: "AH Conseils", forme: "SAS", comptable: "MO", cloture: "30/09/2025", declarationIS: "Rejetée", plaquette: "Finalisée" },
  { raisonSociale: "Aquaparc de Palaiseau", forme: "SAS", comptable: "AB", cloture: "30/09/2025", declarationIS: "Acceptée", plaquette: "Validé" },
  // ...
]

export default function MyTable() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold mb-4">Liste des clients</h1>
      <DataTable columns={columns} data={data} />
    </main>
  )
}
