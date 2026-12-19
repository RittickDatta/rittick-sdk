# Tabs

Use Tabs to switch between related panels. Give the list an accessible name and
use the same unique value on each trigger and its panel.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Tabs defaultValue="overview">
  <TabsList aria-label="Project">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Project summary</TabsContent>
  <TabsContent value="activity">Recent updates</TabsContent>
</Tabs>;
```

Use `value` and `onValueChange` for controlled selection, or `defaultValue`
for uncontrolled selection. The default horizontal list uses Left and Right
Arrow keys. Set `orientation="vertical"` for Up and Down Arrow keys.
Home and End move to the first and last enabled tabs. With
`activationMode="manual"`, Enter or Space activates the focused tab.
The component inherits the theme and accepts a `visualStyle` override.
