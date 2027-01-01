import type { SchemaTypeDefinition } from "sanity";
import { category } from "./documents/category";
import { course } from "./documents/course";
import { instructor } from "./documents/instructor";
import { lesson } from "./documents/lesson";
import { blockContent } from "./objects/block-content";
import { codeBlock } from "./objects/code-block";
import { module } from "./objects/module";
import { learningOutcome } from "./objects/learning-outcome";
import { resource } from "./objects/resource";

export const schemaTypes: SchemaTypeDefinition[] = [
  course,
  lesson,
  instructor,
  category,
  module,
  learningOutcome,
  resource,
  blockContent,
  codeBlock,
];
