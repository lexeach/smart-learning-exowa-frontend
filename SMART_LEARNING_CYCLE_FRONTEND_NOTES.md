# Smart Learning Cycle frontend integration
The Learning Cycle form now submits grade-level completion fields and history displays common grade-level entries. `SelectStudent.tsx` provides the parent profile selection screen and calls the new student-specific assessment-start API.

The final attempt-taking screen must be wired to the app's existing paper renderer and submission logic using the `paper.questions` from the assessment response and `attempt._id` as the student-specific attempt key. This source update does not yet redirect the existing legacy paper submission endpoint; do not treat SLC assessment submission as production-complete until that adapter is integrated.
