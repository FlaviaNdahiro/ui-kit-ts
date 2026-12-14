# React TypeScript UI Component Library

A reusable and strongly typed React component library built with **React 19, TypeScript, Vite, Tailwind CSS v4, and clsx**.

This project migrates reusable React components to TypeScript and adds new UI components with reusable props, accessible markup, and strict type checking.

## Features

- Reusable UI components with documented TypeScript props.
- Strict TypeScript checking.
- Literal union types for component variants and sizes.
- Native HTML attributes supported by components.
- Polymorphic components using the `as` prop.
- Generic components using `Select<T>` and `List<T>`.
- Compound Tabs components using React Context.
- Accessible form controls and interactive elements.
- Tailwind CSS v4 styling.
- Type tests using `@ts-expect-error`.

## Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- clsx
- ESLint

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/FlaviaNdahiro/ui-kit-ts.git
```

Navigate into the project:

```bash
cd ui-kit-ts
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Runs TypeScript checks and creates a production build. |
| `npm run lint` | Runs ESLint. |
| `npm run preview` | Previews the production build. |

## Components

### New UI Components

| Component | Props Type | Description |
|---|---|---|
| `Button` | `ButtonProps` | Reusable button with variants, sizes, loading state, and icons. |
| `Alert` | `AlertProps` | Feedback messages with info, success, warning, and error types. |
| `Input` | `InputProps` | Accessible input with label, hint, and error support. |
| `Card` | `CardProps<E>` | Flexible polymorphic container. |
| `Select` | `SelectProps<T>` | Generic select component for different data types. |
| `List` | `ListProps<T>` | Generic list component for rendering collections. |
| `Tabs` | `TabsProps` | Compound tab component with shared context. |
| `Tabs.List` | `TabsListProps` | Container for tab buttons. |
| `Tabs.Trigger` | `TabsTriggerProps` | Individual tab button. |
| `Tabs.Content` | `TabsContentProps` | Content associated with a tab. |

### Migrated Team Directory Components

The project also includes these migrated Week 7 components:

- `Panel`
- `StatusBadge`
- `MemberCard`
- `MemberGrid`
- `SearchBar`
- `StatusFilter`
- `MemberCount`

## TypeScript Component Examples

### Button Variants and Sizes

`Button` supports the following variants:

- `primary`
- `secondary`
- `outline`
- `ghost`
- `danger`

Available sizes:

- `sm`
- `md`
- `lg`

Example:

```tsx
<Button variant="primary" size="md">
  Save
</Button>

<Button variant="danger" size="lg">
  Delete
</Button>
```

### Alert Types

`Alert` supports four types:

- `info`
- `success`
- `warning`
- `error`

The `onRetry` callback is only supported for error alerts.

```tsx
<Alert type="success" title="Success">
  Your changes have been saved.
</Alert>

<Alert type="error" onRetry={() => console.log("Retry")}>
  Something went wrong.
</Alert>
```

### Polymorphic Card

The `Card` component supports an `as` prop, allowing it to render different HTML elements while keeping their native attributes typed.

```tsx
<Card as="section" padding="lg">
  Section content
</Card>

<Card as="a" href="/products">
  Product link
</Card>
```

For example, `href` is valid when the card renders as an anchor, but not when it renders as a section.

### Generic Select

`Select<T>` supports different data types through generics.

```tsx
interface District {
  id: number;
  name: string;
}

<Select<District>
  label="District"
  options={districts}
  value={selectedDistrict}
  onChange={(district) => console.log(district.name)}
  getLabel={(district) => district.name}
  getKey={(district) => district.id}
/>
```

The selected value and callback use the same `District` type.

### Generic List

`List<T>` renders a collection of typed items.

```tsx
<List<District>
  items={districts}
  getKey={(district) => district.id}
  renderItem={(district) => (
    <span>{district.name}</span>
  )}
/>
```

The `getKey` and `renderItem` callbacks receive correctly inferred item types.

### Compound Tabs

The Tabs component uses compound components to keep related tab elements together.

```tsx
<Tabs defaultValue="overview">
  <Tabs.List label="Component documentation">
    <Tabs.Trigger value="overview">
      Overview
    </Tabs.Trigger>

    <Tabs.Trigger value="details">
      Details
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Content value="overview">
    Overview content
  </Tabs.Content>

  <Tabs.Content value="details">
    Details content
  </Tabs.Content>
</Tabs>
```

## Type Safety

The project includes TypeScript examples and negative type tests in:

`src/type-tests.tsx`

The type tests check that invalid component props are rejected, including:

- Invalid button variants.
- Invalid button sizes.
- Invalid Alert callback combinations.
- Missing required Input labels.
- Invalid HTML attributes for polymorphic Card elements.
- Incorrect Select callback types.
- Incorrect generic List item types.

The project uses `@ts-expect-error` to confirm that TypeScript catches these mistakes during the build.

Run the type checks and production build:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   └── ui/
│       ├── Tabs/
│       ├── Alert.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── List.tsx
│       ├── Select.tsx
│       └── index.ts
├── App.tsx
├── index.css
└── type-tests.tsx
```

## Author

**Flavia Ndahiro**

Individual project — Advanced Frontend Web Development.

- GitHub: [FlaviaNdahiro](https://github.com/FlaviaNdahiro)
- Repository: [ui-kit-ts](https://github.com/FlaviaNdahiro/ui-kit-ts)

## License

This project is available for educational purposes.
