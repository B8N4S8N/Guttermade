/**
 * Split a SQL script into statements without breaking dollar-quoted function
 * bodies or string literals. PostgreSQL's extended query protocol accepts one
 * statement at a time, which is what node-postgres sends.
 */
export function splitSql(script: string): string[] {
  const statements: string[] = [];
  let current = "";
  let index = 0;
  let dollarTag: string | null = null;

  while (index < script.length) {
    if (dollarTag) {
      if (script.startsWith(dollarTag, index)) {
        current += dollarTag;
        index += dollarTag.length;
        dollarTag = null;
        continue;
      }
      current += script[index];
      index += 1;
      continue;
    }

    const dollar = script.slice(index).match(/^\$[A-Za-z0-9_]*\$/);
    if (script[index] === "$" && dollar) {
      dollarTag = dollar[0];
      current += dollarTag;
      index += dollarTag.length;
      continue;
    }

    if (script[index] === "-" && script[index + 1] === "-") {
      const end = script.indexOf("\n", index);
      const comment = end === -1 ? script.slice(index) : script.slice(index, end + 1);
      current += comment;
      index += comment.length;
      continue;
    }

    if (script[index] === "'") {
      current += script[index];
      index += 1;
      while (index < script.length) {
        current += script[index];
        if (script[index] === "'") {
          if (script[index + 1] === "'") {
            current += script[index + 1];
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      continue;
    }

    if (script[index] === ";") {
      pushStatement(statements, current);
      current = "";
      index += 1;
      continue;
    }

    current += script[index];
    index += 1;
  }

  pushStatement(statements, current);
  return statements;
}

function pushStatement(statements: string[], statement: string): void {
  const withoutComments = statement
    .replace(/--[^\n]*/g, "")
    .trim();
  if (withoutComments.length > 0) {
    statements.push(statement.trim());
  }
}
