
import { useRef } from "react";
import {
  Alert,
  Button,
  Card,
  Input,
  List,
  Select,
} from "./components/ui";

interface District {
  id: number;
  name: string;
}

const districts: District[] = [
  { id: 1, name: "Gasabo" },
  { id: 2, name: "Kicukiro" },
];

const selectedDistrict: District = districts[0];

export function ComponentTypeTests() {
  const anchorRef = useRef<HTMLAnchorElement>(null);


  return (
    <div>
      <Button variant="primary" size="md">
        Save
      </Button>

      <Alert type="error" onRetry={() => {}}>
        Something went wrong.
      </Alert>

      <Input label="Email address" name="email" />

      <Card as="section" padding="lg">
        Section card
      </Card>

      <Card as="a" href="/products" ref={anchorRef}>
        Product link
      </Card>

      <Select<District>
        label="District"
        options={districts}
        value={selectedDistrict}
        onChange={(district: District) => console.log(district.name)}
        getLabel={(district) => district.name}
        getKey={(district) => district.id}
      />

      <List<District>
        items={districts}
        getKey={(district) => district.id}
        renderItem={(district) => <span>{district.name}</span>}
      />
    </div>
  );
}

// @ts-expect-error: invalid button variant
const invalidButton = <Button variant="succes">Save</Button>;

// @ts-expect-error: invalid button size
const invalidButtonSize = <Button size="extra-large">Save</Button>;

// @ts-expect-error: onRetry is only allowed for error alerts
const invalidAlert = <Alert type="info" onRetry={() => {}}>Information</Alert>;

// @ts-expect-error: Input requires a label
const invalidInput = <Input name="email" />;

// @ts-expect-error: href is not valid on a section element
const invalidCard = <Card as="section" href="/products">Invalid section</Card>;



const invalidSelect = (
  <Select<District>
    label="District"
    options={districts}
    value={selectedDistrict}
    // @ts-expect-error: Select onChange must receive a District
    onChange={(value: string) => console.log(value)}
    getLabel={(district) => district.name}
    getKey={(district) => district.id}
  />
);

const invalidList = (
  <List<District>
    // @ts-expect-error: List items must be District objects
    items={["Gasabo", "Kicukiro"]}
    getKey={(district) => district.id}
    renderItem={(district) => district.name}
  />
);

void invalidButton;
void invalidButtonSize;
void invalidAlert;
void invalidInput;
void invalidCard;
void invalidSelect;
void invalidList;
