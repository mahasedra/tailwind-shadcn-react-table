'use client'

import * as React from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Search,
  Building2,
  UserCog,
  Clock3,
  CalendarClock,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

interface Client {
  raisonSociale: string
  forme: string
  comptable: string
  cloture: string
  declarationIS: string
  plaquette: string
}

interface DataTableProps {
  columns: ColumnDef<Client, any>[]
  data: Client[]
}

export function DataTable({ columns, data }: DataTableProps) {
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [filters, setFilters] = React.useState({
    forme: "",
    comptable: "",
    frequence: "",
    echeance: ""
  })
  const [modeAnalytique, setModeAnalytique] = React.useState(false)

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  return (
    <div className="space-y-4">
      {/* 🔍 Barre de recherche + filtres + switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Filtres + recherche */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Recherche */}
          <div className="relative w-[220px]">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Trouver un client..."
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-8"
            />
          </div>

          {/* Forme */}
          <div className="relative w-[160px]">
            <Building2 className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
            <Select
              onValueChange={(val) => setFilters(f => ({ ...f, forme: val }))}
              value={filters.forme}
            >
              <SelectTrigger className="pl-8">
                <SelectValue placeholder="Forme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SAS">SAS</SelectItem>
                <SelectItem value="SARL">SARL</SelectItem>
                <SelectItem value="SCI">SCI</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Comptable */}
          <div className="relative w-[160px]">
            <UserCog className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
            <Select
              onValueChange={(val) => setFilters(f => ({ ...f, comptable: val }))}
              value={filters.comptable}
            >
              <SelectTrigger className="pl-8">
                <SelectValue placeholder="Comptable" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AE">AE</SelectItem>
                <SelectItem value="CD">CD</SelectItem>
                <SelectItem value="MO">MO</SelectItem>
                <SelectItem value="EF">EF</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fréquence */}
          <div className="relative w-[160px]">
            <Clock3 className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
            <Select
              onValueChange={(val) => setFilters(f => ({ ...f, frequence: val }))}
              value={filters.frequence}
            >
              <SelectTrigger className="pl-8">
                <SelectValue placeholder="Fréquence" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mensuelle">Mensuelle</SelectItem>
                <SelectItem value="trimestrielle">Trimestrielle</SelectItem>
                <SelectItem value="annuelle">Annuelle</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Échéance */}
          <div className="relative w-[160px]">
            <CalendarClock className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
            <Select
              onValueChange={(val) => setFilters(f => ({ ...f, echeance: val }))}
              value={filters.echeance}
            >
              <SelectTrigger className="pl-8">
                <SelectValue placeholder="Échéance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="proche">Proche</SelectItem>
                <SelectItem value="future">Future</SelectItem>
                <SelectItem value="passée">Passée</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Switch mode analytique */}
        <div className="flex items-center gap-2 ml-auto">
          <Label htmlFor="mode-analytique" className="text-sm text-gray-600">
            Mode analytique
          </Label>
          <Switch
            id="mode-analytique"
            checked={modeAnalytique}
            onCheckedChange={setModeAnalytique}
          />
        </div>
      </div>

      {/* 📋 Tableau */}
      <div className="rounded-lg border bg-white shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center py-6">
                  Aucun résultat trouvé.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* 📄 Pagination */}
      <div className="flex justify-between items-center pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Précédent
        </Button>

        <span className="text-sm">
          Page {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="flex items-center gap-1"
        >
          Suivant <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
