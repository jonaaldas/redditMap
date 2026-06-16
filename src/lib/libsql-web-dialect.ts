import type { Client } from "@libsql/client/web";
import {
  type CompiledQuery,
  type DatabaseConnection,
  type Dialect,
  type Driver,
  type Kysely,
  type QueryCompiler,
  SqliteAdapter,
  SqliteIntrospector,
  SqliteQueryCompiler,
  type TransactionSettings,
} from "kysely";

export class LibsqlWebDialect implements Dialect {
  constructor(private readonly client: Client) {}

  createAdapter() {
    return new SqliteAdapter();
  }

  createDriver(): Driver {
    return new LibsqlWebDriver(this.client);
  }

  createIntrospector(db: Kysely<any>) {
    return new SqliteIntrospector(db);
  }

  createQueryCompiler(): QueryCompiler {
    return new SqliteQueryCompiler();
  }
}

class LibsqlWebDriver implements Driver {
  constructor(private readonly client: Client) {}

  async init() {}

  async acquireConnection(): Promise<DatabaseConnection> {
    return new LibsqlWebConnection(this.client);
  }

  async beginTransaction(connection: DatabaseConnection, _settings: TransactionSettings) {
    await (connection as LibsqlWebConnection).beginTransaction();
  }

  async commitTransaction(connection: DatabaseConnection) {
    await (connection as LibsqlWebConnection).commitTransaction();
  }

  async rollbackTransaction(connection: DatabaseConnection) {
    await (connection as LibsqlWebConnection).rollbackTransaction();
  }

  async releaseConnection() {}

  async destroy() {
    this.client.close();
  }
}

class LibsqlWebConnection implements DatabaseConnection {
  private transaction: Awaited<ReturnType<Client["transaction"]>> | undefined;

  constructor(private readonly client: Client) {}

  async executeQuery<R>(compiledQuery: CompiledQuery) {
    const target = this.transaction ?? this.client;
    const result = await target.execute({
      sql: compiledQuery.sql,
      args: compiledQuery.parameters as any[],
    });

    return {
      insertId: result.lastInsertRowid,
      numAffectedRows: BigInt(result.rowsAffected),
      rows: result.rows as R[],
    };
  }

  async beginTransaction() {
    if (this.transaction) {
      throw new Error("Transaction already in progress");
    }

    this.transaction = await this.client.transaction();
  }

  async commitTransaction() {
    if (!this.transaction) {
      throw new Error("No transaction to commit");
    }

    await this.transaction.commit();
    this.transaction = undefined;
  }

  async rollbackTransaction() {
    if (!this.transaction) {
      throw new Error("No transaction to rollback");
    }

    await this.transaction.rollback();
    this.transaction = undefined;
  }

  async *streamQuery() {
    throw new Error("Libsql web driver does not support streaming yet");
  }
}
