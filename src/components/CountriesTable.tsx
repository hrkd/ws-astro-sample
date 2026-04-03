import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Country } from "@/data/countries";

interface Props {
  countries: Country[];
}

export function CountriesTable({ countries }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>国名</TableHead>
          <TableHead>地域</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {countries.map((c) => (
          <TableRow key={c.id}>
            <TableCell className="font-medium">{c.name}</TableCell>
            <TableCell>{c.region}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
