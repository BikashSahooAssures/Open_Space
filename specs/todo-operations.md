# TodoMVC Operations Test Plan

## Application Overview

Target: https://demo.playwright.dev/todomvc/. The application is the React TodoMVC demo. Scope: add one and multiple tasks, edit/cancel edits, complete/uncomplete, delete, Active and Completed filters, clear completed, empty and whitespace input handling, and active counter behavior. Explored live in Chromium using the provided seed.spec.ts. Observed: Enter adds non-empty titles and clears the entry; empty and spaces-only submissions add nothing; double-click opens inline edit; Enter commits; Escape restores the original title; committing a blank edit removes that task; completing/uncompleting adjusts the active count; active/completed filters show only matching rows; Clear completed removes completed rows and preserves active rows; per-row Delete removes the selected row; controls including the counter are hidden when the list becomes empty. Each scenario assumes an independent clean app state (fresh context or reset persisted app state) and is suitable for manual execution. Priorities: P1 core workflows, P2 negative/boundary/edge behavior. Test cases only; no automation scripts are generated.

## Test Scenarios

### 1. Todo Operations

**Seed:** `seed.spec.ts`

#### 1.1. TC-TODO-001 [P1] [Positive] Add one new task

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Open the target URL in an independent clean app state with no tasks. Test data: `Buy milk`.
    - expect: The empty state shows the task-entry textbox and no task rows.
  2. Enter `Buy milk` in the textbox labeled `What needs to be done?` and press Enter.
    - expect: Exactly one row titled `Buy milk` appears.
    - expect: The new task is active and its checkbox is unchecked.
    - expect: The entry textbox is cleared and ready for another task.
    - expect: The counter reads `1 item left`.

#### 1.2. TC-TODO-002 [P1] [Positive] Add multiple distinct tasks

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start from an independent clean app state. Test data in submission order: `Buy milk`, `Write report`, `Call dentist`.
    - expect: No task rows are present initially.
  2. Enter each title in the task-entry textbox and press Enter after each title.
    - expect: All three titles appear exactly once in submission order.
    - expect: All three tasks are active.
    - expect: The counter reads `3 items left`.

#### 1.3. TC-TODO-003 [P1] [Positive] Edit an existing task and commit with Enter

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: initial title `Buy milk`; replacement title `Buy groceries`. Add the initial task.
    - expect: One active task titled `Buy milk` is shown and the counter reads `1 item left`.
  2. Double-click the task title, replace its text with `Buy groceries`, and press Enter.
    - expect: The inline editor closes and the row displays `Buy groceries`, not `Buy milk`.
    - expect: The task remains active and the counter remains `1 item left`.

#### 1.4. TC-TODO-004 [P2] [Negative] Cancel an inline edit with Escape

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: original title `Keep me`; uncommitted title `Discard edit`. Add the original task and double-click its title.
    - expect: The inline edit textbox contains `Keep me`.
  2. Replace the editor text with `Discard edit` and press Escape without pressing Enter.
    - expect: The editor closes and the original title `Keep me` remains.
    - expect: `Discard edit` is not shown as a task.
    - expect: The counter remains `1 item left`.

#### 1.5. TC-TODO-005 [P2] [Boundary] Commit a blank inline edit

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: task title `Write report`. Add the task and open its editor by double-clicking the title.
    - expect: The task is present and the counter reads `1 item left`.
  2. Clear the inline editor so it is empty, then press Enter.
    - expect: The task row is removed; the observed application behavior treats a blank edit as task deletion.
    - expect: The counter controls and task list are hidden when the last task is removed.

#### 1.6. TC-TODO-006 [P2] [Negative/Boundary] Submit empty and whitespace-only new task values

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean with no tasks. Test data: empty string and three spaces.
    - expect: The empty state has no task rows or active counter.
  2. Submit the empty textbox using Enter, then enter only three spaces and submit using Enter.
    - expect: Neither submission creates a task row.
    - expect: After the whitespace-only submission, the textbox is cleared.
    - expect: The app remains in the empty state with no task rows or counter controls.

#### 1.7. TC-TODO-007 [P1] [Positive/Boundary] Complete and reactivate a task; verify count transitions

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Keep me`. Add this single task.
    - expect: The task is active and the counter reads `1 item left`.
  2. Check the task's `Toggle Todo` checkbox.
    - expect: The checkbox is checked and the task remains visible in All.
    - expect: The counter reads `0 items left`.
    - expect: The `Clear completed` button is available.
  3. Uncheck the same task.
    - expect: The task is active again and the counter returns to `1 item left`.

#### 1.8. TC-TODO-008 [P1] [Positive] Delete a selected task and update the active count

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Write report` and `Disposable task`. Add both tasks.
    - expect: Both tasks are active and the counter reads `2 items left`.
  2. Hover the `Disposable task` row to reveal its Delete button, then click Delete for that row.
    - expect: `Disposable task` is removed while `Write report` remains.
    - expect: The active counter decreases to `1 item left`.

#### 1.9. TC-TODO-009 [P2] [Boundary] Delete the final task

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Call dentist`. Add the single task.
    - expect: The task row and `1 item left` counter are visible.
  2. Hover the task row and click its Delete button.
    - expect: The task row is removed.
    - expect: The app returns to its empty presentation: the task list, counter, filters, and task-list controls are hidden; the task-entry textbox remains available.

#### 1.10. TC-TODO-010 [P1] [Positive] Filter Active tasks

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Buy groceries`, `Write report`, `Call dentist`. Add all three and mark only `Buy groceries` completed.
    - expect: `Buy groceries` is checked; the other two tasks are active.
    - expect: The active counter reads `2 items left`.
  2. Select the Active filter.
    - expect: Only `Write report` and `Call dentist` are shown.
    - expect: The completed task is filtered out, not deleted.
    - expect: The counter remains `2 items left`.

#### 1.11. TC-TODO-011 [P1] [Positive] Filter Completed tasks and return to All

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Buy groceries`, `Write report`, `Call dentist`. Add all three and mark only `Buy groceries` completed.
    - expect: One task is completed and two tasks are active.
  2. Select Completed, then select All.
    - expect: Completed shows only the checked `Buy groceries` task.
    - expect: All shows all three tasks with their completion states unchanged.
    - expect: The active counter remains `2 items left` throughout filtering.

#### 1.12. TC-TODO-012 [P2] [Negative/Edge] View an empty Completed filter without changing active tasks

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Only active`. Add the active task and do not complete it.
    - expect: The task is visible in All and the counter reads `1 item left`.
  2. Select Completed, then select Active.
    - expect: Completed shows no task rows while the active counter remains `1 item left`.
    - expect: Returning to Active shows `Only active`; filtering has not deleted or changed it.

#### 1.13. TC-TODO-013 [P1] [Positive] Clear completed tasks and preserve active tasks

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: active `Write report`, active `Call dentist`, completed `Buy groceries`. Add all three and complete only `Buy groceries`.
    - expect: All three rows are present; only `Buy groceries` is checked.
    - expect: The counter reads `2 items left` and the `Clear completed` button is available.
  2. Click `Clear completed`.
    - expect: `Buy groceries` is removed, while `Write report` and `Call dentist` remain active.
    - expect: The active counter remains `2 items left`.
    - expect: The `Clear completed` button is no longer shown when there are no completed tasks.

#### 1.14. TC-TODO-014 [P2] [Edge] Clear-completed control is unavailable when there are no completed tasks

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: active task `Still active`. Add the task and leave it unchecked.
    - expect: `Still active` is visible and the counter reads `1 item left`.
    - expect: No `Clear completed` button is shown while there are no completed tasks.
  2. Inspect the available task-list actions without completing the task.
    - expect: The active task remains unchanged.
    - expect: No clear-completed action can remove the active task in this state.

#### 1.15. TC-TODO-015 [P1] [Boundary] Verify counter wording, transitions, and empty-list presentation

**File:** `tests/todo-operations.spec.ts (planning only; not generated)`

**Steps:**
  1. Prerequisites: Start clean. Test data: `Task A`, `Task B`.
    - expect: With no tasks, the task-list and counter controls are hidden.
  2. Add `Task A`, add `Task B`, complete `Task A`, then delete `Task B` using its row Delete button.
    - expect: After Task A is added, the counter reads `1 item left`.
    - expect: After Task B is added, the counter reads `2 items left`.
    - expect: After Task A is completed, the counter reads `1 item left` because completed tasks are excluded.
    - expect: After Task B is deleted, the remaining completed task keeps the active count at zero; the counter reads `0 items left`.
  3. Clear the remaining completed task using `Clear completed`.
    - expect: The list and counter controls are hidden after the final task is removed.
