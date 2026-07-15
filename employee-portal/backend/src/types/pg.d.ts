declare module 'pg' {
  import { EventEmitter } from 'events'
  import { Socket } from 'net'

  export interface PoolConfig {
    connectionString?: string
  }

  export interface QueryResultRow {
    [column: string]: unknown
  }

  export interface QueryResult<R extends QueryResultRow = QueryResultRow> {
    rows: R[]
    rowCount: number
  }

  export interface PoolClient {
    query: <R extends QueryResultRow = QueryResultRow>(
      text: string,
      values?: readonly unknown[],
    ) => Promise<QueryResult<R>>
  }

  export class Pool extends EventEmitter {
    constructor(config?: PoolConfig)
    query: <R extends QueryResultRow = QueryResultRow>(
      text: string,
      values?: readonly unknown[],
    ) => Promise<QueryResult<R>>
  }
}
