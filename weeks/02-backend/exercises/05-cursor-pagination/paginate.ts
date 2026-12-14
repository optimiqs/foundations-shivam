/**
 * Cursor pagination  ·  Hard
 *
 * Lists in our API are paged with cursors, not page numbers, so pages stay correct when new rows
 * arrive. Return one page, newest first, and a cursor that points at where the next page starts.
 *
 * Examples
 *
 *   paginate(rows, { first: 2 })                   ->  2 newest rows, endCursor, hasNextPage: true
 *   paginate(rows, { first: 2, after: endCursor })  ->  the next 2 rows
 *   a new row added between pages                  ->  next page is unchanged
 *   paginate(rows, { first: 2, after: "junk" })     ->  throws InvalidCursorError
 *
 * Rules
 *
 *   - Order by createdAt newest first; when times are equal, the larger id comes first.
 *   - first is a whole number from 1 to 100, otherwise RangeError.
 *   - The cursor is opaque to the caller; decode it and reject anything you did not create.
 *
 * Check your answer:  pnpm learn   or   pnpm test cursor-pagination
 * Stuck? Open HINTS.md in this folder, one hint at a time.
 */
export interface Row {
  id: string;
  createdAt: Date;
}

export interface Page<T> {
  nodes: T[];
  endCursor: string | null;
  hasNextPage: boolean;
}

export class InvalidCursorError extends Error {}

export function paginate<T extends Row>(_rows: T[], _args: { first: number; after?: string }): Page<T> {
  if (
      !Number.isInteger(_args.first) ||
      _args.first < 1 ||
      _args.first > 100
    ) {
      throw new RangeError("first must be from 1 to 100");
    }

    let cursorTime: number | null = null;
    let cursorId: string | null = null;

    if (_args.after !== undefined) {
      if (!_args.after.startsWith("v1:")) {
        throw new InvalidCursorError();
      }

      let data: unknown;

      try {
        data = JSON.parse(decodeURIComponent(_args.after.slice(3)));
      } catch {
        throw new InvalidCursorError();
      }

      if (!Array.isArray(data) || data.length !== 2) {
        throw new InvalidCursorError();
      }

      const dateText: unknown = data[0];
      const id: unknown = data[1];

      if (typeof dateText !== "string" || typeof id !== "string") {
        throw new InvalidCursorError();
      }

      const date = new Date(dateText);

      if (Number.isNaN(date.getTime()) || date.toISOString() !== dateText) {
        throw new InvalidCursorError();
      }

      cursorTime = date.getTime();
      cursorId = id;
    }

    const sorted = _rows.slice();

    sorted.sort(function (a, b) {
      const aTime = a.createdAt.getTime();
      const bTime = b.createdAt.getTime();

      if (aTime !== bTime) {
        return bTime - aTime;
      }

      if (a.id === b.id) return 0;
      return a.id > b.id ? -1 : 1;
    });

    const remaining: T[] = [];

    for (const row of sorted) {
      const rowTime = row.createdAt.getTime();

      if (cursorTime === null || cursorId === null) {
        remaining.push(row);
      } else if (
        rowTime < cursorTime ||
        (rowTime === cursorTime && row.id < cursorId)
      ) {
        remaining.push(row);
      }
    }

    const nodes = remaining.slice(0, _args.first);
    const lastNode = nodes[nodes.length - 1];

    let endCursor: string | null = null;

    if (lastNode !== undefined) {
      const data = [
        lastNode.createdAt.toISOString(),
        lastNode.id,
      ];

      endCursor = "v1:" + encodeURIComponent(JSON.stringify(data));
    }

    return {
      nodes,
      endCursor,
      hasNextPage: remaining.length > _args.first,
    };
}
