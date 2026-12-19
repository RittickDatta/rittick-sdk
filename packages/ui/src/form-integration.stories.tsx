import { zodResolver } from "@hookform/resolvers/zod";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button, Field, Input, TagInput, Text, VStack } from "./index.js";

const projectSchema = z.object({
  name: z.string().trim().min(1, "Enter a project name."),
  tags: z.array(z.string()).min(1, "Add at least one tag."),
});

function ProjectForm() {
  const [project, setProject] = useState<z.output<typeof projectSchema>>();
  const [resetCount, setResetCount] = useState(0);
  const { control, formState, handleSubmit, register, reset } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: "", tags: [] },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(setProject, () => setProject(undefined))}
      onReset={(event) => {
        event.preventDefault();
        reset();
        setResetCount((count) => count + 1);
        setProject(undefined);
      }}
    >
      <VStack gap="md">
        <Field label="Project name" required error={formState.errors.name?.message ?? ""}>
          {(props) => <Input {...props} {...register("name")} />}
        </Field>
        <Controller
          control={control}
          name="tags"
          render={({ field, fieldState }) => (
            <Field
              label="Project tags"
              description="Press Enter to add a tag."
              required
              error={fieldState.error?.message ?? ""}
            >
              {(props) => (
                <TagInput
                  key={resetCount}
                  {...props}
                  name={field.name}
                  ref={field.ref}
                  tags={field.value}
                  onBlur={field.onBlur}
                  onTagsChange={field.onChange}
                />
              )}
            </Field>
          )}
        />
        <Button type="submit">Save project</Button>
        <Button type="reset" variant="outline">
          Reset form
        </Button>
        <Text role="status">
          {project ? `Saved ${project.name} with tags ${project.tags.join(", ")}.` : ""}
        </Text>
      </VStack>
    </form>
  );
}

const meta = {
  title: "Examples/Form integration",
  component: ProjectForm,
} satisfies Meta<typeof ProjectForm>;

export default meta;
export const ReactHookFormAndZod: StoryObj<typeof meta> = {};

export const Light: StoryObj<typeof meta> = {
  render: () => <VisualStyleShowcase colorMode="light" renderExample={() => <ProjectForm />} />,
};

export const Dark: StoryObj<typeof meta> = {
  render: () => <VisualStyleShowcase colorMode="dark" renderExample={() => <ProjectForm />} />,
};
