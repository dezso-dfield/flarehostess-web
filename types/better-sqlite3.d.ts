declare module "better-sqlite3" {
  type RunResult = {
    changes: number;
    lastInsertRowid: number | bigint;
  };

  type Statement = {
    run(...params: unknown[]): RunResult;
    get<T = unknown>(...params: unknown[]): T;
  };

  class Database {
    constructor(filename: string);
    exec(sql: string): this;
    prepare(sql: string): Statement;
  }

  export default Database;
}
