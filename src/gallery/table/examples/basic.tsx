import { Table } from "../../../table";

export default function Ropes() {
  return (
    <Table.Root>
      <Table.Caption>Ropes in the store</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>Rope</Table.ColumnHeader>
          <Table.ColumnHeader data-numeric>Metres</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.RowHeader>Entrance pitch</Table.RowHeader>
          <Table.Cell data-numeric>45</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.RowHeader>The long drop</Table.RowHeader>
          <Table.Cell data-numeric>120</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.RowHeader>Traverse line</Table.RowHeader>
          <Table.Cell data-numeric>30</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Foot>
        <Table.Row>
          <Table.RowHeader>In all</Table.RowHeader>
          <Table.Cell data-numeric>195</Table.Cell>
        </Table.Row>
      </Table.Foot>
    </Table.Root>
  );
}
