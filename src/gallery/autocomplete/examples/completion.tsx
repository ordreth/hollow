import { Autocomplete } from "../../../autocomplete";

const domains = ["example.com", "example.net", "example.org", "mail.example", "post.example"];

export default function Domain() {
  return (
    <Autocomplete.Root items={domains} mode="both">
      <Autocomplete.Input aria-label="Domain" placeholder="Arrow through the domains" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {(domain: string) => (
            <Autocomplete.Item key={domain} value={domain}>
              {domain}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}
