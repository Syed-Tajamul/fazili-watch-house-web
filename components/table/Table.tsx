import type React from "react";
import { BaseTable, Div } from "@/components/general/BaseComponents";
import { cn } from "@/lib/utils";

export interface TableColumn {
  key: string;
  title: string | React.ReactNode;
}

export interface TableProps {
  header: TableColumn[];
  data: Array<Record<string, React.ReactNode>>;
  emptyText?: string;
  className?: string;
}

const Table: React.FC<TableProps> = ({
  header,
  data,
  emptyText = "No items found.",
  className,
}) => {
  if (!data || data.length === 0) {
    return <Div className="text-center text-xs text-olive py-8">{emptyText}</Div>;
  }

  return (
    <Div className="overflow-x-auto">
      <BaseTable
        className={cn("w-full border-collapse text-xs text-left", className)}
      >
        <thead>
          <tr>
            {header.map((col) => (
              <th
                key={col.key}
                className="text-[10px] uppercase tracking-[0.06em] text-olive font-medium py-3 px-2.5 border-b border-border-cream whitespace-nowrap"
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              {header.map((col) => (
                <td
                  key={col.key}
                  className="py-4 px-2.5 border-b border-border-cream/70 align-middle whitespace-nowrap text-ink"
                >
                  {row[col.key] ?? "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </BaseTable>
    </Div>
  );
};

export default Table;
