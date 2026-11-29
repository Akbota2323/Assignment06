# AppSheet configuration (low-code version)

Data source: Google Sheet `Expenses` with columns ID, Created, Category, Amount, Limit, Note.
Table name in AppSheet: `Expenses`. Free plan, prototype only.

## Columns
| Column | Type | Settings |
| --- | --- | --- |
| ID | Text, key | initial value `UNIQUEID()` |
| Created | DateTime | initial value `NOW()` |
| Category | Enum | Food, Transport, Study, Other; Require on; Allow other values off |
| Amount | Decimal | Require on |
| Limit | Decimal | Require on; initial value 1000 |
| Note | Text | |

## Valid If
- Amount: `AND([_THIS]>0, [_THIS]<=1000000)` - error "Amount must be greater than 0 and at most 1000000."
- Limit: `AND([_THIS]>0, [_THIS]<=10000000)` - error "Limit must be greater than 0."
- Note: `LEN([_THIS])<=50` - error "Note must be at most 50 characters."

## Virtual columns
- Total: `SUM(SELECT(Expenses[Amount], AND([Category]=[_THIS].[Category], [Created]<=[_THIS].[Created])))`
- Percent: `[Total]/[Limit]*100` (one decimal shown)
- Status: `IF(ROUND([Total]*100)>ROUND([Limit]*100), "OVER_BUDGET", IF(ROUND([Total]*100)*10>=ROUND([Limit]*100)*8, "WARNING", "OK"))`
- Message: `CONCATENATE([Category], ": total ", [Total], " (", [Percent], "% of limit) -> ", [Status])`

## View
Deck view grouped by category; Message as primary header, Status as secondary header; built-in form for adding an expense.

## Platform restrictions and workarounds
- ROUND() takes one argument, so the status is computed in whole cents.
- Invalid category cannot be entered (dropdown); letters cannot be typed in the numeric field.
- AppSheet does not export the app as source files; this file and the screenshots in `screenshots/` document the configuration.
