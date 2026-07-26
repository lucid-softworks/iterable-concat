# `@lucid-softworks/iterable-concat`

Lazily concatenate multiple iterables.

```ts
import { concatIterables } from "@lucid-softworks/iterable-concat";

[...concatIterables([1, 2], new Set([3]))]; // [1, 2, 3]
```

See the exported types and tests for exact edge-case behavior.
