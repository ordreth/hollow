import { Table } from "../../../table";

const block = { width: "17rem", maxWidth: "100%" };

export default function States() {
  return (
    <>
      <Table.Root style={block}>
        <Table.Caption>Nothing yet</Table.Caption>
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader>
              <Table.SortButton disabled>Sample</Table.SortButton>
            </Table.ColumnHeader>
            <Table.ColumnHeader>Taken</Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Empty colSpan={2}>No samples so far.</Table.Empty>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <div dir="rtl" lang="ar" style={block}>
        <Table.Root>
          <Table.Caption>الكهوف</Table.Caption>
          <Table.Head>
            <Table.Row>
              <Table.ColumnHeader>الكهف</Table.ColumnHeader>
              <Table.ColumnHeader data-numeric>العمق</Table.ColumnHeader>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            <Table.Row selected>
              <Table.RowHeader>الصدى</Table.RowHeader>
              <Table.Cell data-numeric>412</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.RowHeader>النهر</Table.RowHeader>
              <Table.Cell data-numeric>230</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </div>
    </>
  );
}
