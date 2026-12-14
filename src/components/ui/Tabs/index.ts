import TabsRoot from "./Tabs";
import { TabsList } from "./TabsList";
import { TabsTrigger } from "./TabsTrigger";
import { TabsContent } from "./TabsContent";

const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});

export { Tabs, TabsList, TabsTrigger, TabsContent };
export type { TabsProps } from "./Tabs";
export type { TabsListProps } from "./TabsList";
export type { TabsTriggerProps } from "./TabsTrigger";
export type { TabsContentProps } from "./TabsContent";

export default Tabs;
