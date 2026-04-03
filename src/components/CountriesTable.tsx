import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Country } from "@/data/countries";

const ALL = "all";

interface Props {
  countries: Country[];
}

export function CountriesTable({ countries }: Props) {
  const [region, setRegion] = useState(ALL);

  const regions = useMemo(
    () => [...new Set(countries.map((c) => c.region))].sort(),
    [countries],
  );

  const filtered = region === ALL
    ? countries
    : countries.filter((c) => c.region === region);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium">地域で絞り込み</label>
        <Select value={region} onValueChange={setRegion}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>すべて</SelectItem>
            {regions.map((r) => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {filtered.length} 件
        </span>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>国名</TableHead>
            <TableHead>地域</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((c) => (
            <TableRow
              key={c.id}
              className="cursor-pointer"
              onClick={() => window.location.href = `/countries/${c.id}`}
            >
              <TableCell className="font-medium">{c.name}</TableCell>
              <TableCell>{c.region}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
