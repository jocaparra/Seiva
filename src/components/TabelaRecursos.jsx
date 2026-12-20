import { useMemo, useState } from "react";
import { columnFilteringFeature, columnVisibilityFeature, createColumnHelper, createFilteredRowModel, createPaginatedRowModel, createSortedRowModel, filterFn_includesString, rowPaginationFeature, rowSelectionFeature, rowSortingFeature, sortFn_alphanumeric, sortFn_basic, tableFeatures, useTable } from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Segue o exemplo "Data Table" do shadcn/ui (TanStack Table v9). Dados fictícios em content.journey.
const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
});
const coluna = createColumnHelper();

const TONS = {
  sucesso: "bg-[#DDF0E0] text-[#1E5B2C] dark:bg-[#1F3D28] dark:text-[#A8DDB5]",
  andamento: "bg-soft text-actionDark",
  pendente: "bg-[#FBEBD0] text-[#7A4B00] dark:bg-[#3D3016] dark:text-[#F3D29A]",
  negado: "bg-[#FBE1DE] text-[#8F1D14] dark:bg-[#45211D] dark:text-[#F5B5AE]",
};

// "R$ 1.234,50" -> centavos, para ordenar pelo número
const centavos = (v) => Number(v.replace(/\D/g, ""));

export default function TabelaRecursos({ recursos: r, descricao }) {
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});

  const columns = useMemo(() => [
    coluna.display({
      id: "selecionar",
      enableHiding: false,
      header: ({ table }) => (
        <Checkbox checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} aria-label={r.selecionarTudo} />
      ),
      cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label={`${r.selecionar} ${row.original.glosa}`} />,
    }),
    coluna.accessor("status", {
      header: r.colunas.status,
      sortFn: sortFn_alphanumeric,
      cell: ({ row }) => <Badge variant="outline" className={`whitespace-nowrap rounded-full border-transparent px-1 text-[10px] sm:px-2.5 sm:text-[12px] ${TONS[row.original.tom]}`}>{row.original.status}</Badge>,
    }),
    coluna.accessor("glosa", {
      filterFn: filterFn_includesString,
      sortFn: sortFn_alphanumeric,
      header: ({ column }) => (
        <Button type="button" variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")} className="-ml-1 h-8 gap-1 px-1 text-[11px] text-mute sm:text-[13px] [&_svg]:size-3">
          {r.colunas.glosa}
          <ArrowUpDown aria-hidden="true" />
        </Button>
      ),
      cell: ({ row }) => <span className="whitespace-nowrap tabular-nums">{row.original.glosa}</span>,
    }),
    coluna.accessor((l) => centavos(l.valor), {
      id: "valor",
      header: () => <div className="text-right">{r.colunas.valor}</div>,
      cell: ({ row }) => <div className="whitespace-nowrap text-right font-medium tabular-nums">{row.original.valor}</div>,
    }),
    coluna.display({
      id: "acoes",
      enableHiding: false,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost" className="h-8 w-6 p-0 sm:w-8" aria-label={`${r.acoes}: ${row.original.glosa}`}><MoreHorizontal /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{r.acoes}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard?.writeText(row.original.glosa)}>{r.copiar}</DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* itens do exemplo: ainda não abrem nada */}
            {r.outrasAcoes.map((a) => <DropdownMenuItem key={a}>{a}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  ], [r]);

  const table = useTable({
    features,
    data: r.linhas,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: { sorting, columnFilters, columnVisibility, rowSelection },
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });
  const filtro = table.getColumn("glosa")?.getFilterValue() ?? "";
  const celula = "px-0.5 first:pl-1.5 last:pr-0 sm:px-2 sm:first:pl-3 sm:last:pr-1";

  return (
    <Card className="overflow-hidden rounded-2xl border-0 p-1.5 shadow-none sm:p-3">
      <div className="flex items-center gap-2 pb-2">
        <Input value={filtro} onChange={(e) => table.getColumn("glosa")?.setFilterValue(e.target.value)} placeholder={r.busca} aria-label={r.busca} className="h-9 min-w-0 flex-1 bg-card text-[13px] md:text-[13px]" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" size="sm" className="rounded-md">{r.botaoColunas}<ChevronDown /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table.getAllColumns().filter((c) => c.getCanHide()).map((c) => (
              <DropdownMenuCheckboxItem key={c.id} checked={c.getIsVisible()} onCheckedChange={(v) => c.toggleVisibility(!!v)}>{r.colunas[c.id]}</DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-hidden rounded-md border border-line">
        <Table aria-label={descricao} className="text-[11px] sm:text-[13px]">
          <TableHeader>
            {table.getHeaderGroups().map((g) => (
              <TableRow key={g.id}>
                {g.headers.map((h) => (
                  <TableHead key={h.id} className={`${celula} text-mute`}>{h.isPlaceholder ? null : <table.FlexRender header={h} />}</TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  {row.getVisibleCells().map((c) => (
                    <TableCell key={c.id} className={`h-11 py-1 ${celula}`}><table.FlexRender cell={c} /></TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow><TableCell colSpan={columns.length} className="h-11 text-center text-mute">{r.vazio}</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <span className="text-[12px] text-mute" aria-live="polite">{r.selecionadas(table.getFilteredSelectedRowModel().rows.length, table.getFilteredRowModel().rows.length)}</span>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" className="rounded-md" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>{r.anterior}</Button>
          <Button type="button" variant="outline" size="sm" className="rounded-md" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>{r.proxima}</Button>
        </div>
      </div>
    </Card>
  );
}
