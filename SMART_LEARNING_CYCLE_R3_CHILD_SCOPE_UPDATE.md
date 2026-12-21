# Smart Learning Cycle + R3 Child Scope Update

- Parent selects a child profile before opening the grade-level common assessment.
- The Learning Cycle attempt page includes an R3 Factor action for each question.
- `childId` is sent to R3 generate, verification-question generation, verification submission, expansion, and learning-content requests.
- The existing LearningView can also pass `?childId=<child ObjectId>` into its R3 dialog for parent-selected learner sessions.
- R3 concept structure remains question-specific/shared; verification progress is child-specific on the backend.

## Important
Deploy this frontend with the matching backend. For existing databases, follow `R3_CHILD_SCOPE_MIGRATION.md` in the backend package to replace the old unique index without deleting documents.
