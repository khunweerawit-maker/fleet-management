
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Vehicle
 * 
 */
export type Vehicle = $Result.DefaultSelection<Prisma.$VehiclePayload>
/**
 * Model VehicleDocument
 * 
 */
export type VehicleDocument = $Result.DefaultSelection<Prisma.$VehicleDocumentPayload>
/**
 * Model WorkOrder
 * 
 */
export type WorkOrder = $Result.DefaultSelection<Prisma.$WorkOrderPayload>
/**
 * Model MaintenanceSchedule
 * 
 */
export type MaintenanceSchedule = $Result.DefaultSelection<Prisma.$MaintenanceSchedulePayload>
/**
 * Model FuelRecord
 * 
 */
export type FuelRecord = $Result.DefaultSelection<Prisma.$FuelRecordPayload>
/**
 * Model Alert
 * 
 */
export type Alert = $Result.DefaultSelection<Prisma.$AlertPayload>
/**
 * Model IssueReport
 * 
 */
export type IssueReport = $Result.DefaultSelection<Prisma.$IssueReportPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  admin: 'admin',
  maintenance: 'maintenance',
  manager: 'manager',
  driver: 'driver'
};

export type Role = (typeof Role)[keyof typeof Role]


export const VehicleStatus: {
  active: 'active',
  in_repair: 'in_repair',
  parked: 'parked',
  sold: 'sold'
};

export type VehicleStatus = (typeof VehicleStatus)[keyof typeof VehicleStatus]


export const MileageSource: {
  manual: 'manual',
  gps: 'gps'
};

export type MileageSource = (typeof MileageSource)[keyof typeof MileageSource]


export const DocumentType: {
  insurance: 'insurance',
  tax: 'tax',
  act: 'act',
  other: 'other'
};

export type DocumentType = (typeof DocumentType)[keyof typeof DocumentType]


export const WorkOrderType: {
  PM: 'PM',
  repair: 'repair'
};

export type WorkOrderType = (typeof WorkOrderType)[keyof typeof WorkOrderType]


export const WorkOrderStatus: {
  pending: 'pending',
  in_progress: 'in_progress',
  done: 'done'
};

export type WorkOrderStatus = (typeof WorkOrderStatus)[keyof typeof WorkOrderStatus]


export const IntervalType: {
  mileage: 'mileage',
  time: 'time'
};

export type IntervalType = (typeof IntervalType)[keyof typeof IntervalType]


export const AlertType: {
  pm_due: 'pm_due',
  document_expiry: 'document_expiry',
  repair_overdue: 'repair_overdue'
};

export type AlertType = (typeof AlertType)[keyof typeof AlertType]


export const AlertSeverity: {
  green: 'green',
  yellow: 'yellow',
  red: 'red'
};

export type AlertSeverity = (typeof AlertSeverity)[keyof typeof AlertSeverity]


export const FuelSource: {
  manual_entry: 'manual_entry',
  csv_import: 'csv_import'
};

export type FuelSource = (typeof FuelSource)[keyof typeof FuelSource]


export const IssueStatus: {
  open: 'open',
  in_progress: 'in_progress',
  resolved: 'resolved'
};

export type IssueStatus = (typeof IssueStatus)[keyof typeof IssueStatus]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type VehicleStatus = $Enums.VehicleStatus

export const VehicleStatus: typeof $Enums.VehicleStatus

export type MileageSource = $Enums.MileageSource

export const MileageSource: typeof $Enums.MileageSource

export type DocumentType = $Enums.DocumentType

export const DocumentType: typeof $Enums.DocumentType

export type WorkOrderType = $Enums.WorkOrderType

export const WorkOrderType: typeof $Enums.WorkOrderType

export type WorkOrderStatus = $Enums.WorkOrderStatus

export const WorkOrderStatus: typeof $Enums.WorkOrderStatus

export type IntervalType = $Enums.IntervalType

export const IntervalType: typeof $Enums.IntervalType

export type AlertType = $Enums.AlertType

export const AlertType: typeof $Enums.AlertType

export type AlertSeverity = $Enums.AlertSeverity

export const AlertSeverity: typeof $Enums.AlertSeverity

export type FuelSource = $Enums.FuelSource

export const FuelSource: typeof $Enums.FuelSource

export type IssueStatus = $Enums.IssueStatus

export const IssueStatus: typeof $Enums.IssueStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vehicle`: Exposes CRUD operations for the **Vehicle** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vehicles
    * const vehicles = await prisma.vehicle.findMany()
    * ```
    */
  get vehicle(): Prisma.VehicleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vehicleDocument`: Exposes CRUD operations for the **VehicleDocument** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VehicleDocuments
    * const vehicleDocuments = await prisma.vehicleDocument.findMany()
    * ```
    */
  get vehicleDocument(): Prisma.VehicleDocumentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.workOrder`: Exposes CRUD operations for the **WorkOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WorkOrders
    * const workOrders = await prisma.workOrder.findMany()
    * ```
    */
  get workOrder(): Prisma.WorkOrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.maintenanceSchedule`: Exposes CRUD operations for the **MaintenanceSchedule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MaintenanceSchedules
    * const maintenanceSchedules = await prisma.maintenanceSchedule.findMany()
    * ```
    */
  get maintenanceSchedule(): Prisma.MaintenanceScheduleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fuelRecord`: Exposes CRUD operations for the **FuelRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FuelRecords
    * const fuelRecords = await prisma.fuelRecord.findMany()
    * ```
    */
  get fuelRecord(): Prisma.FuelRecordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.alert`: Exposes CRUD operations for the **Alert** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Alerts
    * const alerts = await prisma.alert.findMany()
    * ```
    */
  get alert(): Prisma.AlertDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.issueReport`: Exposes CRUD operations for the **IssueReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IssueReports
    * const issueReports = await prisma.issueReport.findMany()
    * ```
    */
  get issueReport(): Prisma.IssueReportDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Vehicle: 'Vehicle',
    VehicleDocument: 'VehicleDocument',
    WorkOrder: 'WorkOrder',
    MaintenanceSchedule: 'MaintenanceSchedule',
    FuelRecord: 'FuelRecord',
    Alert: 'Alert',
    IssueReport: 'IssueReport'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "vehicle" | "vehicleDocument" | "workOrder" | "maintenanceSchedule" | "fuelRecord" | "alert" | "issueReport"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Vehicle: {
        payload: Prisma.$VehiclePayload<ExtArgs>
        fields: Prisma.VehicleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VehicleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VehicleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          findFirst: {
            args: Prisma.VehicleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VehicleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          findMany: {
            args: Prisma.VehicleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>[]
          }
          create: {
            args: Prisma.VehicleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          createMany: {
            args: Prisma.VehicleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VehicleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>[]
          }
          delete: {
            args: Prisma.VehicleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          update: {
            args: Prisma.VehicleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          deleteMany: {
            args: Prisma.VehicleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VehicleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VehicleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>[]
          }
          upsert: {
            args: Prisma.VehicleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiclePayload>
          }
          aggregate: {
            args: Prisma.VehicleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVehicle>
          }
          groupBy: {
            args: Prisma.VehicleGroupByArgs<ExtArgs>
            result: $Utils.Optional<VehicleGroupByOutputType>[]
          }
          count: {
            args: Prisma.VehicleCountArgs<ExtArgs>
            result: $Utils.Optional<VehicleCountAggregateOutputType> | number
          }
        }
      }
      VehicleDocument: {
        payload: Prisma.$VehicleDocumentPayload<ExtArgs>
        fields: Prisma.VehicleDocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VehicleDocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VehicleDocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          findFirst: {
            args: Prisma.VehicleDocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VehicleDocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          findMany: {
            args: Prisma.VehicleDocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>[]
          }
          create: {
            args: Prisma.VehicleDocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          createMany: {
            args: Prisma.VehicleDocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VehicleDocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>[]
          }
          delete: {
            args: Prisma.VehicleDocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          update: {
            args: Prisma.VehicleDocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          deleteMany: {
            args: Prisma.VehicleDocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VehicleDocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VehicleDocumentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>[]
          }
          upsert: {
            args: Prisma.VehicleDocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehicleDocumentPayload>
          }
          aggregate: {
            args: Prisma.VehicleDocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVehicleDocument>
          }
          groupBy: {
            args: Prisma.VehicleDocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<VehicleDocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.VehicleDocumentCountArgs<ExtArgs>
            result: $Utils.Optional<VehicleDocumentCountAggregateOutputType> | number
          }
        }
      }
      WorkOrder: {
        payload: Prisma.$WorkOrderPayload<ExtArgs>
        fields: Prisma.WorkOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WorkOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WorkOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          findFirst: {
            args: Prisma.WorkOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WorkOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          findMany: {
            args: Prisma.WorkOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>[]
          }
          create: {
            args: Prisma.WorkOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          createMany: {
            args: Prisma.WorkOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WorkOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>[]
          }
          delete: {
            args: Prisma.WorkOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          update: {
            args: Prisma.WorkOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          deleteMany: {
            args: Prisma.WorkOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WorkOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WorkOrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>[]
          }
          upsert: {
            args: Prisma.WorkOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WorkOrderPayload>
          }
          aggregate: {
            args: Prisma.WorkOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWorkOrder>
          }
          groupBy: {
            args: Prisma.WorkOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<WorkOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.WorkOrderCountArgs<ExtArgs>
            result: $Utils.Optional<WorkOrderCountAggregateOutputType> | number
          }
        }
      }
      MaintenanceSchedule: {
        payload: Prisma.$MaintenanceSchedulePayload<ExtArgs>
        fields: Prisma.MaintenanceScheduleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaintenanceScheduleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaintenanceScheduleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          findFirst: {
            args: Prisma.MaintenanceScheduleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaintenanceScheduleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          findMany: {
            args: Prisma.MaintenanceScheduleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>[]
          }
          create: {
            args: Prisma.MaintenanceScheduleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          createMany: {
            args: Prisma.MaintenanceScheduleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaintenanceScheduleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>[]
          }
          delete: {
            args: Prisma.MaintenanceScheduleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          update: {
            args: Prisma.MaintenanceScheduleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          deleteMany: {
            args: Prisma.MaintenanceScheduleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaintenanceScheduleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaintenanceScheduleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>[]
          }
          upsert: {
            args: Prisma.MaintenanceScheduleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceSchedulePayload>
          }
          aggregate: {
            args: Prisma.MaintenanceScheduleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaintenanceSchedule>
          }
          groupBy: {
            args: Prisma.MaintenanceScheduleGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaintenanceScheduleGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaintenanceScheduleCountArgs<ExtArgs>
            result: $Utils.Optional<MaintenanceScheduleCountAggregateOutputType> | number
          }
        }
      }
      FuelRecord: {
        payload: Prisma.$FuelRecordPayload<ExtArgs>
        fields: Prisma.FuelRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FuelRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FuelRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          findFirst: {
            args: Prisma.FuelRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FuelRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          findMany: {
            args: Prisma.FuelRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>[]
          }
          create: {
            args: Prisma.FuelRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          createMany: {
            args: Prisma.FuelRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FuelRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>[]
          }
          delete: {
            args: Prisma.FuelRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          update: {
            args: Prisma.FuelRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          deleteMany: {
            args: Prisma.FuelRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FuelRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FuelRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>[]
          }
          upsert: {
            args: Prisma.FuelRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelRecordPayload>
          }
          aggregate: {
            args: Prisma.FuelRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFuelRecord>
          }
          groupBy: {
            args: Prisma.FuelRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<FuelRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.FuelRecordCountArgs<ExtArgs>
            result: $Utils.Optional<FuelRecordCountAggregateOutputType> | number
          }
        }
      }
      Alert: {
        payload: Prisma.$AlertPayload<ExtArgs>
        fields: Prisma.AlertFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AlertFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AlertFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findFirst: {
            args: Prisma.AlertFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AlertFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findMany: {
            args: Prisma.AlertFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          create: {
            args: Prisma.AlertCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          createMany: {
            args: Prisma.AlertCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AlertCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          delete: {
            args: Prisma.AlertDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          update: {
            args: Prisma.AlertUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          deleteMany: {
            args: Prisma.AlertDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AlertUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AlertUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          upsert: {
            args: Prisma.AlertUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          aggregate: {
            args: Prisma.AlertAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlert>
          }
          groupBy: {
            args: Prisma.AlertGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlertGroupByOutputType>[]
          }
          count: {
            args: Prisma.AlertCountArgs<ExtArgs>
            result: $Utils.Optional<AlertCountAggregateOutputType> | number
          }
        }
      }
      IssueReport: {
        payload: Prisma.$IssueReportPayload<ExtArgs>
        fields: Prisma.IssueReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IssueReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IssueReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          findFirst: {
            args: Prisma.IssueReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IssueReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          findMany: {
            args: Prisma.IssueReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>[]
          }
          create: {
            args: Prisma.IssueReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          createMany: {
            args: Prisma.IssueReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IssueReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>[]
          }
          delete: {
            args: Prisma.IssueReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          update: {
            args: Prisma.IssueReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          deleteMany: {
            args: Prisma.IssueReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IssueReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IssueReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>[]
          }
          upsert: {
            args: Prisma.IssueReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IssueReportPayload>
          }
          aggregate: {
            args: Prisma.IssueReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIssueReport>
          }
          groupBy: {
            args: Prisma.IssueReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<IssueReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.IssueReportCountArgs<ExtArgs>
            result: $Utils.Optional<IssueReportCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    vehicle?: VehicleOmit
    vehicleDocument?: VehicleDocumentOmit
    workOrder?: WorkOrderOmit
    maintenanceSchedule?: MaintenanceScheduleOmit
    fuelRecord?: FuelRecordOmit
    alert?: AlertOmit
    issueReport?: IssueReportOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    vehicles: number
    workOrders: number
    fuelRecords: number
    issueReports: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicles?: boolean | UserCountOutputTypeCountVehiclesArgs
    workOrders?: boolean | UserCountOutputTypeCountWorkOrdersArgs
    fuelRecords?: boolean | UserCountOutputTypeCountFuelRecordsArgs
    issueReports?: boolean | UserCountOutputTypeCountIssueReportsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountVehiclesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VehicleWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountWorkOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WorkOrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFuelRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelRecordWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountIssueReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IssueReportWhereInput
  }


  /**
   * Count Type VehicleCountOutputType
   */

  export type VehicleCountOutputType = {
    documents: number
    workOrders: number
    maintenanceSchedules: number
    fuelRecords: number
    alerts: number
    issueReports: number
  }

  export type VehicleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    documents?: boolean | VehicleCountOutputTypeCountDocumentsArgs
    workOrders?: boolean | VehicleCountOutputTypeCountWorkOrdersArgs
    maintenanceSchedules?: boolean | VehicleCountOutputTypeCountMaintenanceSchedulesArgs
    fuelRecords?: boolean | VehicleCountOutputTypeCountFuelRecordsArgs
    alerts?: boolean | VehicleCountOutputTypeCountAlertsArgs
    issueReports?: boolean | VehicleCountOutputTypeCountIssueReportsArgs
  }

  // Custom InputTypes
  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleCountOutputType
     */
    select?: VehicleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VehicleDocumentWhereInput
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountWorkOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WorkOrderWhereInput
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountMaintenanceSchedulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaintenanceScheduleWhereInput
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountFuelRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelRecordWhereInput
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountAlertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
  }

  /**
   * VehicleCountOutputType without action
   */
  export type VehicleCountOutputTypeCountIssueReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IssueReportWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    branch: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    branch: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    role: number
    branch: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    branch?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    branch?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    branch?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string
    role: $Enums.Role
    branch: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    branch?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicles?: boolean | User$vehiclesArgs<ExtArgs>
    workOrders?: boolean | User$workOrdersArgs<ExtArgs>
    fuelRecords?: boolean | User$fuelRecordsArgs<ExtArgs>
    issueReports?: boolean | User$issueReportsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    branch?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    branch?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    branch?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "role" | "branch" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicles?: boolean | User$vehiclesArgs<ExtArgs>
    workOrders?: boolean | User$workOrdersArgs<ExtArgs>
    fuelRecords?: boolean | User$fuelRecordsArgs<ExtArgs>
    issueReports?: boolean | User$issueReportsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      vehicles: Prisma.$VehiclePayload<ExtArgs>[]
      workOrders: Prisma.$WorkOrderPayload<ExtArgs>[]
      fuelRecords: Prisma.$FuelRecordPayload<ExtArgs>[]
      issueReports: Prisma.$IssueReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string
      role: $Enums.Role
      branch: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicles<T extends User$vehiclesArgs<ExtArgs> = {}>(args?: Subset<T, User$vehiclesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    workOrders<T extends User$workOrdersArgs<ExtArgs> = {}>(args?: Subset<T, User$workOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fuelRecords<T extends User$fuelRecordsArgs<ExtArgs> = {}>(args?: Subset<T, User$fuelRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    issueReports<T extends User$issueReportsArgs<ExtArgs> = {}>(args?: Subset<T, User$issueReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly branch: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.vehicles
   */
  export type User$vehiclesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    where?: VehicleWhereInput
    orderBy?: VehicleOrderByWithRelationInput | VehicleOrderByWithRelationInput[]
    cursor?: VehicleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VehicleScalarFieldEnum | VehicleScalarFieldEnum[]
  }

  /**
   * User.workOrders
   */
  export type User$workOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    where?: WorkOrderWhereInput
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    cursor?: WorkOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WorkOrderScalarFieldEnum | WorkOrderScalarFieldEnum[]
  }

  /**
   * User.fuelRecords
   */
  export type User$fuelRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    where?: FuelRecordWhereInput
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    cursor?: FuelRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FuelRecordScalarFieldEnum | FuelRecordScalarFieldEnum[]
  }

  /**
   * User.issueReports
   */
  export type User$issueReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    where?: IssueReportWhereInput
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    cursor?: IssueReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IssueReportScalarFieldEnum | IssueReportScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Vehicle
   */

  export type AggregateVehicle = {
    _count: VehicleCountAggregateOutputType | null
    _avg: VehicleAvgAggregateOutputType | null
    _sum: VehicleSumAggregateOutputType | null
    _min: VehicleMinAggregateOutputType | null
    _max: VehicleMaxAggregateOutputType | null
  }

  export type VehicleAvgAggregateOutputType = {
    year: number | null
    currentMileage: number | null
  }

  export type VehicleSumAggregateOutputType = {
    year: number | null
    currentMileage: number | null
  }

  export type VehicleMinAggregateOutputType = {
    id: string | null
    plateNumber: string | null
    brand: string | null
    model: string | null
    year: number | null
    vehicleType: string | null
    registeredDate: Date | null
    status: $Enums.VehicleStatus | null
    currentMileage: number | null
    mileageSource: $Enums.MileageSource | null
    branch: string | null
    photoUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
    driverId: string | null
  }

  export type VehicleMaxAggregateOutputType = {
    id: string | null
    plateNumber: string | null
    brand: string | null
    model: string | null
    year: number | null
    vehicleType: string | null
    registeredDate: Date | null
    status: $Enums.VehicleStatus | null
    currentMileage: number | null
    mileageSource: $Enums.MileageSource | null
    branch: string | null
    photoUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
    driverId: string | null
  }

  export type VehicleCountAggregateOutputType = {
    id: number
    plateNumber: number
    brand: number
    model: number
    year: number
    vehicleType: number
    registeredDate: number
    status: number
    currentMileage: number
    mileageSource: number
    branch: number
    photoUrl: number
    createdAt: number
    updatedAt: number
    driverId: number
    _all: number
  }


  export type VehicleAvgAggregateInputType = {
    year?: true
    currentMileage?: true
  }

  export type VehicleSumAggregateInputType = {
    year?: true
    currentMileage?: true
  }

  export type VehicleMinAggregateInputType = {
    id?: true
    plateNumber?: true
    brand?: true
    model?: true
    year?: true
    vehicleType?: true
    registeredDate?: true
    status?: true
    currentMileage?: true
    mileageSource?: true
    branch?: true
    photoUrl?: true
    createdAt?: true
    updatedAt?: true
    driverId?: true
  }

  export type VehicleMaxAggregateInputType = {
    id?: true
    plateNumber?: true
    brand?: true
    model?: true
    year?: true
    vehicleType?: true
    registeredDate?: true
    status?: true
    currentMileage?: true
    mileageSource?: true
    branch?: true
    photoUrl?: true
    createdAt?: true
    updatedAt?: true
    driverId?: true
  }

  export type VehicleCountAggregateInputType = {
    id?: true
    plateNumber?: true
    brand?: true
    model?: true
    year?: true
    vehicleType?: true
    registeredDate?: true
    status?: true
    currentMileage?: true
    mileageSource?: true
    branch?: true
    photoUrl?: true
    createdAt?: true
    updatedAt?: true
    driverId?: true
    _all?: true
  }

  export type VehicleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vehicle to aggregate.
     */
    where?: VehicleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehicles to fetch.
     */
    orderBy?: VehicleOrderByWithRelationInput | VehicleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VehicleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehicles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehicles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vehicles
    **/
    _count?: true | VehicleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VehicleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VehicleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VehicleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VehicleMaxAggregateInputType
  }

  export type GetVehicleAggregateType<T extends VehicleAggregateArgs> = {
        [P in keyof T & keyof AggregateVehicle]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVehicle[P]>
      : GetScalarType<T[P], AggregateVehicle[P]>
  }




  export type VehicleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VehicleWhereInput
    orderBy?: VehicleOrderByWithAggregationInput | VehicleOrderByWithAggregationInput[]
    by: VehicleScalarFieldEnum[] | VehicleScalarFieldEnum
    having?: VehicleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VehicleCountAggregateInputType | true
    _avg?: VehicleAvgAggregateInputType
    _sum?: VehicleSumAggregateInputType
    _min?: VehicleMinAggregateInputType
    _max?: VehicleMaxAggregateInputType
  }

  export type VehicleGroupByOutputType = {
    id: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date
    status: $Enums.VehicleStatus
    currentMileage: number
    mileageSource: $Enums.MileageSource
    branch: string | null
    photoUrl: string | null
    createdAt: Date
    updatedAt: Date
    driverId: string | null
    _count: VehicleCountAggregateOutputType | null
    _avg: VehicleAvgAggregateOutputType | null
    _sum: VehicleSumAggregateOutputType | null
    _min: VehicleMinAggregateOutputType | null
    _max: VehicleMaxAggregateOutputType | null
  }

  type GetVehicleGroupByPayload<T extends VehicleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VehicleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VehicleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VehicleGroupByOutputType[P]>
            : GetScalarType<T[P], VehicleGroupByOutputType[P]>
        }
      >
    >


  export type VehicleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plateNumber?: boolean
    brand?: boolean
    model?: boolean
    year?: boolean
    vehicleType?: boolean
    registeredDate?: boolean
    status?: boolean
    currentMileage?: boolean
    mileageSource?: boolean
    branch?: boolean
    photoUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    driverId?: boolean
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
    documents?: boolean | Vehicle$documentsArgs<ExtArgs>
    workOrders?: boolean | Vehicle$workOrdersArgs<ExtArgs>
    maintenanceSchedules?: boolean | Vehicle$maintenanceSchedulesArgs<ExtArgs>
    fuelRecords?: boolean | Vehicle$fuelRecordsArgs<ExtArgs>
    alerts?: boolean | Vehicle$alertsArgs<ExtArgs>
    issueReports?: boolean | Vehicle$issueReportsArgs<ExtArgs>
    _count?: boolean | VehicleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vehicle"]>

  export type VehicleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plateNumber?: boolean
    brand?: boolean
    model?: boolean
    year?: boolean
    vehicleType?: boolean
    registeredDate?: boolean
    status?: boolean
    currentMileage?: boolean
    mileageSource?: boolean
    branch?: boolean
    photoUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    driverId?: boolean
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
  }, ExtArgs["result"]["vehicle"]>

  export type VehicleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plateNumber?: boolean
    brand?: boolean
    model?: boolean
    year?: boolean
    vehicleType?: boolean
    registeredDate?: boolean
    status?: boolean
    currentMileage?: boolean
    mileageSource?: boolean
    branch?: boolean
    photoUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    driverId?: boolean
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
  }, ExtArgs["result"]["vehicle"]>

  export type VehicleSelectScalar = {
    id?: boolean
    plateNumber?: boolean
    brand?: boolean
    model?: boolean
    year?: boolean
    vehicleType?: boolean
    registeredDate?: boolean
    status?: boolean
    currentMileage?: boolean
    mileageSource?: boolean
    branch?: boolean
    photoUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    driverId?: boolean
  }

  export type VehicleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plateNumber" | "brand" | "model" | "year" | "vehicleType" | "registeredDate" | "status" | "currentMileage" | "mileageSource" | "branch" | "photoUrl" | "createdAt" | "updatedAt" | "driverId", ExtArgs["result"]["vehicle"]>
  export type VehicleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
    documents?: boolean | Vehicle$documentsArgs<ExtArgs>
    workOrders?: boolean | Vehicle$workOrdersArgs<ExtArgs>
    maintenanceSchedules?: boolean | Vehicle$maintenanceSchedulesArgs<ExtArgs>
    fuelRecords?: boolean | Vehicle$fuelRecordsArgs<ExtArgs>
    alerts?: boolean | Vehicle$alertsArgs<ExtArgs>
    issueReports?: boolean | Vehicle$issueReportsArgs<ExtArgs>
    _count?: boolean | VehicleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VehicleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
  }
  export type VehicleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | Vehicle$driverArgs<ExtArgs>
  }

  export type $VehiclePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vehicle"
    objects: {
      driver: Prisma.$UserPayload<ExtArgs> | null
      documents: Prisma.$VehicleDocumentPayload<ExtArgs>[]
      workOrders: Prisma.$WorkOrderPayload<ExtArgs>[]
      maintenanceSchedules: Prisma.$MaintenanceSchedulePayload<ExtArgs>[]
      fuelRecords: Prisma.$FuelRecordPayload<ExtArgs>[]
      alerts: Prisma.$AlertPayload<ExtArgs>[]
      issueReports: Prisma.$IssueReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      plateNumber: string
      brand: string
      model: string
      year: number
      vehicleType: string
      registeredDate: Date
      status: $Enums.VehicleStatus
      currentMileage: number
      mileageSource: $Enums.MileageSource
      branch: string | null
      photoUrl: string | null
      createdAt: Date
      updatedAt: Date
      driverId: string | null
    }, ExtArgs["result"]["vehicle"]>
    composites: {}
  }

  type VehicleGetPayload<S extends boolean | null | undefined | VehicleDefaultArgs> = $Result.GetResult<Prisma.$VehiclePayload, S>

  type VehicleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VehicleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VehicleCountAggregateInputType | true
    }

  export interface VehicleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vehicle'], meta: { name: 'Vehicle' } }
    /**
     * Find zero or one Vehicle that matches the filter.
     * @param {VehicleFindUniqueArgs} args - Arguments to find a Vehicle
     * @example
     * // Get one Vehicle
     * const vehicle = await prisma.vehicle.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VehicleFindUniqueArgs>(args: SelectSubset<T, VehicleFindUniqueArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Vehicle that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VehicleFindUniqueOrThrowArgs} args - Arguments to find a Vehicle
     * @example
     * // Get one Vehicle
     * const vehicle = await prisma.vehicle.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VehicleFindUniqueOrThrowArgs>(args: SelectSubset<T, VehicleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vehicle that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleFindFirstArgs} args - Arguments to find a Vehicle
     * @example
     * // Get one Vehicle
     * const vehicle = await prisma.vehicle.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VehicleFindFirstArgs>(args?: SelectSubset<T, VehicleFindFirstArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vehicle that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleFindFirstOrThrowArgs} args - Arguments to find a Vehicle
     * @example
     * // Get one Vehicle
     * const vehicle = await prisma.vehicle.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VehicleFindFirstOrThrowArgs>(args?: SelectSubset<T, VehicleFindFirstOrThrowArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Vehicles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vehicles
     * const vehicles = await prisma.vehicle.findMany()
     * 
     * // Get first 10 Vehicles
     * const vehicles = await prisma.vehicle.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vehicleWithIdOnly = await prisma.vehicle.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VehicleFindManyArgs>(args?: SelectSubset<T, VehicleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Vehicle.
     * @param {VehicleCreateArgs} args - Arguments to create a Vehicle.
     * @example
     * // Create one Vehicle
     * const Vehicle = await prisma.vehicle.create({
     *   data: {
     *     // ... data to create a Vehicle
     *   }
     * })
     * 
     */
    create<T extends VehicleCreateArgs>(args: SelectSubset<T, VehicleCreateArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Vehicles.
     * @param {VehicleCreateManyArgs} args - Arguments to create many Vehicles.
     * @example
     * // Create many Vehicles
     * const vehicle = await prisma.vehicle.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VehicleCreateManyArgs>(args?: SelectSubset<T, VehicleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vehicles and returns the data saved in the database.
     * @param {VehicleCreateManyAndReturnArgs} args - Arguments to create many Vehicles.
     * @example
     * // Create many Vehicles
     * const vehicle = await prisma.vehicle.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vehicles and only return the `id`
     * const vehicleWithIdOnly = await prisma.vehicle.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VehicleCreateManyAndReturnArgs>(args?: SelectSubset<T, VehicleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Vehicle.
     * @param {VehicleDeleteArgs} args - Arguments to delete one Vehicle.
     * @example
     * // Delete one Vehicle
     * const Vehicle = await prisma.vehicle.delete({
     *   where: {
     *     // ... filter to delete one Vehicle
     *   }
     * })
     * 
     */
    delete<T extends VehicleDeleteArgs>(args: SelectSubset<T, VehicleDeleteArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Vehicle.
     * @param {VehicleUpdateArgs} args - Arguments to update one Vehicle.
     * @example
     * // Update one Vehicle
     * const vehicle = await prisma.vehicle.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VehicleUpdateArgs>(args: SelectSubset<T, VehicleUpdateArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Vehicles.
     * @param {VehicleDeleteManyArgs} args - Arguments to filter Vehicles to delete.
     * @example
     * // Delete a few Vehicles
     * const { count } = await prisma.vehicle.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VehicleDeleteManyArgs>(args?: SelectSubset<T, VehicleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vehicles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vehicles
     * const vehicle = await prisma.vehicle.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VehicleUpdateManyArgs>(args: SelectSubset<T, VehicleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vehicles and returns the data updated in the database.
     * @param {VehicleUpdateManyAndReturnArgs} args - Arguments to update many Vehicles.
     * @example
     * // Update many Vehicles
     * const vehicle = await prisma.vehicle.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Vehicles and only return the `id`
     * const vehicleWithIdOnly = await prisma.vehicle.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VehicleUpdateManyAndReturnArgs>(args: SelectSubset<T, VehicleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Vehicle.
     * @param {VehicleUpsertArgs} args - Arguments to update or create a Vehicle.
     * @example
     * // Update or create a Vehicle
     * const vehicle = await prisma.vehicle.upsert({
     *   create: {
     *     // ... data to create a Vehicle
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vehicle we want to update
     *   }
     * })
     */
    upsert<T extends VehicleUpsertArgs>(args: SelectSubset<T, VehicleUpsertArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Vehicles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleCountArgs} args - Arguments to filter Vehicles to count.
     * @example
     * // Count the number of Vehicles
     * const count = await prisma.vehicle.count({
     *   where: {
     *     // ... the filter for the Vehicles we want to count
     *   }
     * })
    **/
    count<T extends VehicleCountArgs>(
      args?: Subset<T, VehicleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VehicleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vehicle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VehicleAggregateArgs>(args: Subset<T, VehicleAggregateArgs>): Prisma.PrismaPromise<GetVehicleAggregateType<T>>

    /**
     * Group by Vehicle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VehicleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VehicleGroupByArgs['orderBy'] }
        : { orderBy?: VehicleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VehicleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehicleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vehicle model
   */
  readonly fields: VehicleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vehicle.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VehicleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    driver<T extends Vehicle$driverArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$driverArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    documents<T extends Vehicle$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    workOrders<T extends Vehicle$workOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$workOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    maintenanceSchedules<T extends Vehicle$maintenanceSchedulesArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$maintenanceSchedulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fuelRecords<T extends Vehicle$fuelRecordsArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$fuelRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    alerts<T extends Vehicle$alertsArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    issueReports<T extends Vehicle$issueReportsArgs<ExtArgs> = {}>(args?: Subset<T, Vehicle$issueReportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Vehicle model
   */
  interface VehicleFieldRefs {
    readonly id: FieldRef<"Vehicle", 'String'>
    readonly plateNumber: FieldRef<"Vehicle", 'String'>
    readonly brand: FieldRef<"Vehicle", 'String'>
    readonly model: FieldRef<"Vehicle", 'String'>
    readonly year: FieldRef<"Vehicle", 'Int'>
    readonly vehicleType: FieldRef<"Vehicle", 'String'>
    readonly registeredDate: FieldRef<"Vehicle", 'DateTime'>
    readonly status: FieldRef<"Vehicle", 'VehicleStatus'>
    readonly currentMileage: FieldRef<"Vehicle", 'Float'>
    readonly mileageSource: FieldRef<"Vehicle", 'MileageSource'>
    readonly branch: FieldRef<"Vehicle", 'String'>
    readonly photoUrl: FieldRef<"Vehicle", 'String'>
    readonly createdAt: FieldRef<"Vehicle", 'DateTime'>
    readonly updatedAt: FieldRef<"Vehicle", 'DateTime'>
    readonly driverId: FieldRef<"Vehicle", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Vehicle findUnique
   */
  export type VehicleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter, which Vehicle to fetch.
     */
    where: VehicleWhereUniqueInput
  }

  /**
   * Vehicle findUniqueOrThrow
   */
  export type VehicleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter, which Vehicle to fetch.
     */
    where: VehicleWhereUniqueInput
  }

  /**
   * Vehicle findFirst
   */
  export type VehicleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter, which Vehicle to fetch.
     */
    where?: VehicleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehicles to fetch.
     */
    orderBy?: VehicleOrderByWithRelationInput | VehicleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vehicles.
     */
    cursor?: VehicleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehicles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehicles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vehicles.
     */
    distinct?: VehicleScalarFieldEnum | VehicleScalarFieldEnum[]
  }

  /**
   * Vehicle findFirstOrThrow
   */
  export type VehicleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter, which Vehicle to fetch.
     */
    where?: VehicleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehicles to fetch.
     */
    orderBy?: VehicleOrderByWithRelationInput | VehicleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vehicles.
     */
    cursor?: VehicleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehicles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehicles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vehicles.
     */
    distinct?: VehicleScalarFieldEnum | VehicleScalarFieldEnum[]
  }

  /**
   * Vehicle findMany
   */
  export type VehicleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter, which Vehicles to fetch.
     */
    where?: VehicleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehicles to fetch.
     */
    orderBy?: VehicleOrderByWithRelationInput | VehicleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vehicles.
     */
    cursor?: VehicleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehicles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehicles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vehicles.
     */
    distinct?: VehicleScalarFieldEnum | VehicleScalarFieldEnum[]
  }

  /**
   * Vehicle create
   */
  export type VehicleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * The data needed to create a Vehicle.
     */
    data: XOR<VehicleCreateInput, VehicleUncheckedCreateInput>
  }

  /**
   * Vehicle createMany
   */
  export type VehicleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vehicles.
     */
    data: VehicleCreateManyInput | VehicleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vehicle createManyAndReturn
   */
  export type VehicleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * The data used to create many Vehicles.
     */
    data: VehicleCreateManyInput | VehicleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vehicle update
   */
  export type VehicleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * The data needed to update a Vehicle.
     */
    data: XOR<VehicleUpdateInput, VehicleUncheckedUpdateInput>
    /**
     * Choose, which Vehicle to update.
     */
    where: VehicleWhereUniqueInput
  }

  /**
   * Vehicle updateMany
   */
  export type VehicleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vehicles.
     */
    data: XOR<VehicleUpdateManyMutationInput, VehicleUncheckedUpdateManyInput>
    /**
     * Filter which Vehicles to update
     */
    where?: VehicleWhereInput
    /**
     * Limit how many Vehicles to update.
     */
    limit?: number
  }

  /**
   * Vehicle updateManyAndReturn
   */
  export type VehicleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * The data used to update Vehicles.
     */
    data: XOR<VehicleUpdateManyMutationInput, VehicleUncheckedUpdateManyInput>
    /**
     * Filter which Vehicles to update
     */
    where?: VehicleWhereInput
    /**
     * Limit how many Vehicles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vehicle upsert
   */
  export type VehicleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * The filter to search for the Vehicle to update in case it exists.
     */
    where: VehicleWhereUniqueInput
    /**
     * In case the Vehicle found by the `where` argument doesn't exist, create a new Vehicle with this data.
     */
    create: XOR<VehicleCreateInput, VehicleUncheckedCreateInput>
    /**
     * In case the Vehicle was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VehicleUpdateInput, VehicleUncheckedUpdateInput>
  }

  /**
   * Vehicle delete
   */
  export type VehicleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
    /**
     * Filter which Vehicle to delete.
     */
    where: VehicleWhereUniqueInput
  }

  /**
   * Vehicle deleteMany
   */
  export type VehicleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vehicles to delete
     */
    where?: VehicleWhereInput
    /**
     * Limit how many Vehicles to delete.
     */
    limit?: number
  }

  /**
   * Vehicle.driver
   */
  export type Vehicle$driverArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Vehicle.documents
   */
  export type Vehicle$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    where?: VehicleDocumentWhereInput
    orderBy?: VehicleDocumentOrderByWithRelationInput | VehicleDocumentOrderByWithRelationInput[]
    cursor?: VehicleDocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VehicleDocumentScalarFieldEnum | VehicleDocumentScalarFieldEnum[]
  }

  /**
   * Vehicle.workOrders
   */
  export type Vehicle$workOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    where?: WorkOrderWhereInput
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    cursor?: WorkOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WorkOrderScalarFieldEnum | WorkOrderScalarFieldEnum[]
  }

  /**
   * Vehicle.maintenanceSchedules
   */
  export type Vehicle$maintenanceSchedulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    where?: MaintenanceScheduleWhereInput
    orderBy?: MaintenanceScheduleOrderByWithRelationInput | MaintenanceScheduleOrderByWithRelationInput[]
    cursor?: MaintenanceScheduleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MaintenanceScheduleScalarFieldEnum | MaintenanceScheduleScalarFieldEnum[]
  }

  /**
   * Vehicle.fuelRecords
   */
  export type Vehicle$fuelRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    where?: FuelRecordWhereInput
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    cursor?: FuelRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FuelRecordScalarFieldEnum | FuelRecordScalarFieldEnum[]
  }

  /**
   * Vehicle.alerts
   */
  export type Vehicle$alertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    cursor?: AlertWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Vehicle.issueReports
   */
  export type Vehicle$issueReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    where?: IssueReportWhereInput
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    cursor?: IssueReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IssueReportScalarFieldEnum | IssueReportScalarFieldEnum[]
  }

  /**
   * Vehicle without action
   */
  export type VehicleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehicle
     */
    select?: VehicleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vehicle
     */
    omit?: VehicleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleInclude<ExtArgs> | null
  }


  /**
   * Model VehicleDocument
   */

  export type AggregateVehicleDocument = {
    _count: VehicleDocumentCountAggregateOutputType | null
    _min: VehicleDocumentMinAggregateOutputType | null
    _max: VehicleDocumentMaxAggregateOutputType | null
  }

  export type VehicleDocumentMinAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    type: $Enums.DocumentType | null
    expiryDate: Date | null
    fileUrl: string | null
    createdAt: Date | null
  }

  export type VehicleDocumentMaxAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    type: $Enums.DocumentType | null
    expiryDate: Date | null
    fileUrl: string | null
    createdAt: Date | null
  }

  export type VehicleDocumentCountAggregateOutputType = {
    id: number
    vehicleId: number
    type: number
    expiryDate: number
    fileUrl: number
    createdAt: number
    _all: number
  }


  export type VehicleDocumentMinAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    expiryDate?: true
    fileUrl?: true
    createdAt?: true
  }

  export type VehicleDocumentMaxAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    expiryDate?: true
    fileUrl?: true
    createdAt?: true
  }

  export type VehicleDocumentCountAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    expiryDate?: true
    fileUrl?: true
    createdAt?: true
    _all?: true
  }

  export type VehicleDocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleDocument to aggregate.
     */
    where?: VehicleDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VehicleDocuments to fetch.
     */
    orderBy?: VehicleDocumentOrderByWithRelationInput | VehicleDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VehicleDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VehicleDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VehicleDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VehicleDocuments
    **/
    _count?: true | VehicleDocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VehicleDocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VehicleDocumentMaxAggregateInputType
  }

  export type GetVehicleDocumentAggregateType<T extends VehicleDocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateVehicleDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVehicleDocument[P]>
      : GetScalarType<T[P], AggregateVehicleDocument[P]>
  }




  export type VehicleDocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VehicleDocumentWhereInput
    orderBy?: VehicleDocumentOrderByWithAggregationInput | VehicleDocumentOrderByWithAggregationInput[]
    by: VehicleDocumentScalarFieldEnum[] | VehicleDocumentScalarFieldEnum
    having?: VehicleDocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VehicleDocumentCountAggregateInputType | true
    _min?: VehicleDocumentMinAggregateInputType
    _max?: VehicleDocumentMaxAggregateInputType
  }

  export type VehicleDocumentGroupByOutputType = {
    id: string
    vehicleId: string
    type: $Enums.DocumentType
    expiryDate: Date
    fileUrl: string | null
    createdAt: Date
    _count: VehicleDocumentCountAggregateOutputType | null
    _min: VehicleDocumentMinAggregateOutputType | null
    _max: VehicleDocumentMaxAggregateOutputType | null
  }

  type GetVehicleDocumentGroupByPayload<T extends VehicleDocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VehicleDocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VehicleDocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VehicleDocumentGroupByOutputType[P]>
            : GetScalarType<T[P], VehicleDocumentGroupByOutputType[P]>
        }
      >
    >


  export type VehicleDocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    expiryDate?: boolean
    fileUrl?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vehicleDocument"]>

  export type VehicleDocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    expiryDate?: boolean
    fileUrl?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vehicleDocument"]>

  export type VehicleDocumentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    expiryDate?: boolean
    fileUrl?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vehicleDocument"]>

  export type VehicleDocumentSelectScalar = {
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    expiryDate?: boolean
    fileUrl?: boolean
    createdAt?: boolean
  }

  export type VehicleDocumentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vehicleId" | "type" | "expiryDate" | "fileUrl" | "createdAt", ExtArgs["result"]["vehicleDocument"]>
  export type VehicleDocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type VehicleDocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type VehicleDocumentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }

  export type $VehicleDocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VehicleDocument"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vehicleId: string
      type: $Enums.DocumentType
      expiryDate: Date
      fileUrl: string | null
      createdAt: Date
    }, ExtArgs["result"]["vehicleDocument"]>
    composites: {}
  }

  type VehicleDocumentGetPayload<S extends boolean | null | undefined | VehicleDocumentDefaultArgs> = $Result.GetResult<Prisma.$VehicleDocumentPayload, S>

  type VehicleDocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VehicleDocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VehicleDocumentCountAggregateInputType | true
    }

  export interface VehicleDocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VehicleDocument'], meta: { name: 'VehicleDocument' } }
    /**
     * Find zero or one VehicleDocument that matches the filter.
     * @param {VehicleDocumentFindUniqueArgs} args - Arguments to find a VehicleDocument
     * @example
     * // Get one VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VehicleDocumentFindUniqueArgs>(args: SelectSubset<T, VehicleDocumentFindUniqueArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VehicleDocument that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VehicleDocumentFindUniqueOrThrowArgs} args - Arguments to find a VehicleDocument
     * @example
     * // Get one VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VehicleDocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, VehicleDocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VehicleDocument that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentFindFirstArgs} args - Arguments to find a VehicleDocument
     * @example
     * // Get one VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VehicleDocumentFindFirstArgs>(args?: SelectSubset<T, VehicleDocumentFindFirstArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VehicleDocument that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentFindFirstOrThrowArgs} args - Arguments to find a VehicleDocument
     * @example
     * // Get one VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VehicleDocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, VehicleDocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VehicleDocuments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VehicleDocuments
     * const vehicleDocuments = await prisma.vehicleDocument.findMany()
     * 
     * // Get first 10 VehicleDocuments
     * const vehicleDocuments = await prisma.vehicleDocument.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vehicleDocumentWithIdOnly = await prisma.vehicleDocument.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VehicleDocumentFindManyArgs>(args?: SelectSubset<T, VehicleDocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VehicleDocument.
     * @param {VehicleDocumentCreateArgs} args - Arguments to create a VehicleDocument.
     * @example
     * // Create one VehicleDocument
     * const VehicleDocument = await prisma.vehicleDocument.create({
     *   data: {
     *     // ... data to create a VehicleDocument
     *   }
     * })
     * 
     */
    create<T extends VehicleDocumentCreateArgs>(args: SelectSubset<T, VehicleDocumentCreateArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VehicleDocuments.
     * @param {VehicleDocumentCreateManyArgs} args - Arguments to create many VehicleDocuments.
     * @example
     * // Create many VehicleDocuments
     * const vehicleDocument = await prisma.vehicleDocument.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VehicleDocumentCreateManyArgs>(args?: SelectSubset<T, VehicleDocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VehicleDocuments and returns the data saved in the database.
     * @param {VehicleDocumentCreateManyAndReturnArgs} args - Arguments to create many VehicleDocuments.
     * @example
     * // Create many VehicleDocuments
     * const vehicleDocument = await prisma.vehicleDocument.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VehicleDocuments and only return the `id`
     * const vehicleDocumentWithIdOnly = await prisma.vehicleDocument.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VehicleDocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, VehicleDocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VehicleDocument.
     * @param {VehicleDocumentDeleteArgs} args - Arguments to delete one VehicleDocument.
     * @example
     * // Delete one VehicleDocument
     * const VehicleDocument = await prisma.vehicleDocument.delete({
     *   where: {
     *     // ... filter to delete one VehicleDocument
     *   }
     * })
     * 
     */
    delete<T extends VehicleDocumentDeleteArgs>(args: SelectSubset<T, VehicleDocumentDeleteArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VehicleDocument.
     * @param {VehicleDocumentUpdateArgs} args - Arguments to update one VehicleDocument.
     * @example
     * // Update one VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VehicleDocumentUpdateArgs>(args: SelectSubset<T, VehicleDocumentUpdateArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VehicleDocuments.
     * @param {VehicleDocumentDeleteManyArgs} args - Arguments to filter VehicleDocuments to delete.
     * @example
     * // Delete a few VehicleDocuments
     * const { count } = await prisma.vehicleDocument.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VehicleDocumentDeleteManyArgs>(args?: SelectSubset<T, VehicleDocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VehicleDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VehicleDocuments
     * const vehicleDocument = await prisma.vehicleDocument.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VehicleDocumentUpdateManyArgs>(args: SelectSubset<T, VehicleDocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VehicleDocuments and returns the data updated in the database.
     * @param {VehicleDocumentUpdateManyAndReturnArgs} args - Arguments to update many VehicleDocuments.
     * @example
     * // Update many VehicleDocuments
     * const vehicleDocument = await prisma.vehicleDocument.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VehicleDocuments and only return the `id`
     * const vehicleDocumentWithIdOnly = await prisma.vehicleDocument.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VehicleDocumentUpdateManyAndReturnArgs>(args: SelectSubset<T, VehicleDocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VehicleDocument.
     * @param {VehicleDocumentUpsertArgs} args - Arguments to update or create a VehicleDocument.
     * @example
     * // Update or create a VehicleDocument
     * const vehicleDocument = await prisma.vehicleDocument.upsert({
     *   create: {
     *     // ... data to create a VehicleDocument
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VehicleDocument we want to update
     *   }
     * })
     */
    upsert<T extends VehicleDocumentUpsertArgs>(args: SelectSubset<T, VehicleDocumentUpsertArgs<ExtArgs>>): Prisma__VehicleDocumentClient<$Result.GetResult<Prisma.$VehicleDocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VehicleDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentCountArgs} args - Arguments to filter VehicleDocuments to count.
     * @example
     * // Count the number of VehicleDocuments
     * const count = await prisma.vehicleDocument.count({
     *   where: {
     *     // ... the filter for the VehicleDocuments we want to count
     *   }
     * })
    **/
    count<T extends VehicleDocumentCountArgs>(
      args?: Subset<T, VehicleDocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VehicleDocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VehicleDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VehicleDocumentAggregateArgs>(args: Subset<T, VehicleDocumentAggregateArgs>): Prisma.PrismaPromise<GetVehicleDocumentAggregateType<T>>

    /**
     * Group by VehicleDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleDocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VehicleDocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VehicleDocumentGroupByArgs['orderBy'] }
        : { orderBy?: VehicleDocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VehicleDocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehicleDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VehicleDocument model
   */
  readonly fields: VehicleDocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VehicleDocument.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VehicleDocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VehicleDocument model
   */
  interface VehicleDocumentFieldRefs {
    readonly id: FieldRef<"VehicleDocument", 'String'>
    readonly vehicleId: FieldRef<"VehicleDocument", 'String'>
    readonly type: FieldRef<"VehicleDocument", 'DocumentType'>
    readonly expiryDate: FieldRef<"VehicleDocument", 'DateTime'>
    readonly fileUrl: FieldRef<"VehicleDocument", 'String'>
    readonly createdAt: FieldRef<"VehicleDocument", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VehicleDocument findUnique
   */
  export type VehicleDocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter, which VehicleDocument to fetch.
     */
    where: VehicleDocumentWhereUniqueInput
  }

  /**
   * VehicleDocument findUniqueOrThrow
   */
  export type VehicleDocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter, which VehicleDocument to fetch.
     */
    where: VehicleDocumentWhereUniqueInput
  }

  /**
   * VehicleDocument findFirst
   */
  export type VehicleDocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter, which VehicleDocument to fetch.
     */
    where?: VehicleDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VehicleDocuments to fetch.
     */
    orderBy?: VehicleDocumentOrderByWithRelationInput | VehicleDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VehicleDocuments.
     */
    cursor?: VehicleDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VehicleDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VehicleDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VehicleDocuments.
     */
    distinct?: VehicleDocumentScalarFieldEnum | VehicleDocumentScalarFieldEnum[]
  }

  /**
   * VehicleDocument findFirstOrThrow
   */
  export type VehicleDocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter, which VehicleDocument to fetch.
     */
    where?: VehicleDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VehicleDocuments to fetch.
     */
    orderBy?: VehicleDocumentOrderByWithRelationInput | VehicleDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VehicleDocuments.
     */
    cursor?: VehicleDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VehicleDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VehicleDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VehicleDocuments.
     */
    distinct?: VehicleDocumentScalarFieldEnum | VehicleDocumentScalarFieldEnum[]
  }

  /**
   * VehicleDocument findMany
   */
  export type VehicleDocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter, which VehicleDocuments to fetch.
     */
    where?: VehicleDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VehicleDocuments to fetch.
     */
    orderBy?: VehicleDocumentOrderByWithRelationInput | VehicleDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VehicleDocuments.
     */
    cursor?: VehicleDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VehicleDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VehicleDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VehicleDocuments.
     */
    distinct?: VehicleDocumentScalarFieldEnum | VehicleDocumentScalarFieldEnum[]
  }

  /**
   * VehicleDocument create
   */
  export type VehicleDocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a VehicleDocument.
     */
    data: XOR<VehicleDocumentCreateInput, VehicleDocumentUncheckedCreateInput>
  }

  /**
   * VehicleDocument createMany
   */
  export type VehicleDocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VehicleDocuments.
     */
    data: VehicleDocumentCreateManyInput | VehicleDocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VehicleDocument createManyAndReturn
   */
  export type VehicleDocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * The data used to create many VehicleDocuments.
     */
    data: VehicleDocumentCreateManyInput | VehicleDocumentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VehicleDocument update
   */
  export type VehicleDocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a VehicleDocument.
     */
    data: XOR<VehicleDocumentUpdateInput, VehicleDocumentUncheckedUpdateInput>
    /**
     * Choose, which VehicleDocument to update.
     */
    where: VehicleDocumentWhereUniqueInput
  }

  /**
   * VehicleDocument updateMany
   */
  export type VehicleDocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VehicleDocuments.
     */
    data: XOR<VehicleDocumentUpdateManyMutationInput, VehicleDocumentUncheckedUpdateManyInput>
    /**
     * Filter which VehicleDocuments to update
     */
    where?: VehicleDocumentWhereInput
    /**
     * Limit how many VehicleDocuments to update.
     */
    limit?: number
  }

  /**
   * VehicleDocument updateManyAndReturn
   */
  export type VehicleDocumentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * The data used to update VehicleDocuments.
     */
    data: XOR<VehicleDocumentUpdateManyMutationInput, VehicleDocumentUncheckedUpdateManyInput>
    /**
     * Filter which VehicleDocuments to update
     */
    where?: VehicleDocumentWhereInput
    /**
     * Limit how many VehicleDocuments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VehicleDocument upsert
   */
  export type VehicleDocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the VehicleDocument to update in case it exists.
     */
    where: VehicleDocumentWhereUniqueInput
    /**
     * In case the VehicleDocument found by the `where` argument doesn't exist, create a new VehicleDocument with this data.
     */
    create: XOR<VehicleDocumentCreateInput, VehicleDocumentUncheckedCreateInput>
    /**
     * In case the VehicleDocument was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VehicleDocumentUpdateInput, VehicleDocumentUncheckedUpdateInput>
  }

  /**
   * VehicleDocument delete
   */
  export type VehicleDocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
    /**
     * Filter which VehicleDocument to delete.
     */
    where: VehicleDocumentWhereUniqueInput
  }

  /**
   * VehicleDocument deleteMany
   */
  export type VehicleDocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleDocuments to delete
     */
    where?: VehicleDocumentWhereInput
    /**
     * Limit how many VehicleDocuments to delete.
     */
    limit?: number
  }

  /**
   * VehicleDocument without action
   */
  export type VehicleDocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleDocument
     */
    select?: VehicleDocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VehicleDocument
     */
    omit?: VehicleDocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehicleDocumentInclude<ExtArgs> | null
  }


  /**
   * Model WorkOrder
   */

  export type AggregateWorkOrder = {
    _count: WorkOrderCountAggregateOutputType | null
    _avg: WorkOrderAvgAggregateOutputType | null
    _sum: WorkOrderSumAggregateOutputType | null
    _min: WorkOrderMinAggregateOutputType | null
    _max: WorkOrderMaxAggregateOutputType | null
  }

  export type WorkOrderAvgAggregateOutputType = {
    cost: number | null
    mileageAtService: number | null
  }

  export type WorkOrderSumAggregateOutputType = {
    cost: number | null
    mileageAtService: number | null
  }

  export type WorkOrderMinAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    type: $Enums.WorkOrderType | null
    status: $Enums.WorkOrderStatus | null
    description: string | null
    garage: string | null
    cost: number | null
    mileageAtService: number | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type WorkOrderMaxAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    type: $Enums.WorkOrderType | null
    status: $Enums.WorkOrderStatus | null
    description: string | null
    garage: string | null
    cost: number | null
    mileageAtService: number | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type WorkOrderCountAggregateOutputType = {
    id: number
    vehicleId: number
    type: number
    status: number
    description: number
    garage: number
    cost: number
    mileageAtService: number
    partsReplaced: number
    completedAt: number
    createdAt: number
    updatedAt: number
    createdById: number
    _all: number
  }


  export type WorkOrderAvgAggregateInputType = {
    cost?: true
    mileageAtService?: true
  }

  export type WorkOrderSumAggregateInputType = {
    cost?: true
    mileageAtService?: true
  }

  export type WorkOrderMinAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    status?: true
    description?: true
    garage?: true
    cost?: true
    mileageAtService?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type WorkOrderMaxAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    status?: true
    description?: true
    garage?: true
    cost?: true
    mileageAtService?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type WorkOrderCountAggregateInputType = {
    id?: true
    vehicleId?: true
    type?: true
    status?: true
    description?: true
    garage?: true
    cost?: true
    mileageAtService?: true
    partsReplaced?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
    _all?: true
  }

  export type WorkOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WorkOrder to aggregate.
     */
    where?: WorkOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WorkOrders to fetch.
     */
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WorkOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WorkOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WorkOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WorkOrders
    **/
    _count?: true | WorkOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WorkOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WorkOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WorkOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WorkOrderMaxAggregateInputType
  }

  export type GetWorkOrderAggregateType<T extends WorkOrderAggregateArgs> = {
        [P in keyof T & keyof AggregateWorkOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWorkOrder[P]>
      : GetScalarType<T[P], AggregateWorkOrder[P]>
  }




  export type WorkOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WorkOrderWhereInput
    orderBy?: WorkOrderOrderByWithAggregationInput | WorkOrderOrderByWithAggregationInput[]
    by: WorkOrderScalarFieldEnum[] | WorkOrderScalarFieldEnum
    having?: WorkOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WorkOrderCountAggregateInputType | true
    _avg?: WorkOrderAvgAggregateInputType
    _sum?: WorkOrderSumAggregateInputType
    _min?: WorkOrderMinAggregateInputType
    _max?: WorkOrderMaxAggregateInputType
  }

  export type WorkOrderGroupByOutputType = {
    id: string
    vehicleId: string
    type: $Enums.WorkOrderType
    status: $Enums.WorkOrderStatus
    description: string
    garage: string | null
    cost: number | null
    mileageAtService: number | null
    partsReplaced: JsonValue | null
    completedAt: Date | null
    createdAt: Date
    updatedAt: Date
    createdById: string
    _count: WorkOrderCountAggregateOutputType | null
    _avg: WorkOrderAvgAggregateOutputType | null
    _sum: WorkOrderSumAggregateOutputType | null
    _min: WorkOrderMinAggregateOutputType | null
    _max: WorkOrderMaxAggregateOutputType | null
  }

  type GetWorkOrderGroupByPayload<T extends WorkOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WorkOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WorkOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WorkOrderGroupByOutputType[P]>
            : GetScalarType<T[P], WorkOrderGroupByOutputType[P]>
        }
      >
    >


  export type WorkOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    status?: boolean
    description?: boolean
    garage?: boolean
    cost?: boolean
    mileageAtService?: boolean
    partsReplaced?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["workOrder"]>

  export type WorkOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    status?: boolean
    description?: boolean
    garage?: boolean
    cost?: boolean
    mileageAtService?: boolean
    partsReplaced?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["workOrder"]>

  export type WorkOrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    status?: boolean
    description?: boolean
    garage?: boolean
    cost?: boolean
    mileageAtService?: boolean
    partsReplaced?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["workOrder"]>

  export type WorkOrderSelectScalar = {
    id?: boolean
    vehicleId?: boolean
    type?: boolean
    status?: boolean
    description?: boolean
    garage?: boolean
    cost?: boolean
    mileageAtService?: boolean
    partsReplaced?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
  }

  export type WorkOrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vehicleId" | "type" | "status" | "description" | "garage" | "cost" | "mileageAtService" | "partsReplaced" | "completedAt" | "createdAt" | "updatedAt" | "createdById", ExtArgs["result"]["workOrder"]>
  export type WorkOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WorkOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type WorkOrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $WorkOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WorkOrder"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
      createdBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vehicleId: string
      type: $Enums.WorkOrderType
      status: $Enums.WorkOrderStatus
      description: string
      garage: string | null
      cost: number | null
      mileageAtService: number | null
      partsReplaced: Prisma.JsonValue | null
      completedAt: Date | null
      createdAt: Date
      updatedAt: Date
      createdById: string
    }, ExtArgs["result"]["workOrder"]>
    composites: {}
  }

  type WorkOrderGetPayload<S extends boolean | null | undefined | WorkOrderDefaultArgs> = $Result.GetResult<Prisma.$WorkOrderPayload, S>

  type WorkOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WorkOrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WorkOrderCountAggregateInputType | true
    }

  export interface WorkOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WorkOrder'], meta: { name: 'WorkOrder' } }
    /**
     * Find zero or one WorkOrder that matches the filter.
     * @param {WorkOrderFindUniqueArgs} args - Arguments to find a WorkOrder
     * @example
     * // Get one WorkOrder
     * const workOrder = await prisma.workOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WorkOrderFindUniqueArgs>(args: SelectSubset<T, WorkOrderFindUniqueArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WorkOrder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WorkOrderFindUniqueOrThrowArgs} args - Arguments to find a WorkOrder
     * @example
     * // Get one WorkOrder
     * const workOrder = await prisma.workOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WorkOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, WorkOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WorkOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderFindFirstArgs} args - Arguments to find a WorkOrder
     * @example
     * // Get one WorkOrder
     * const workOrder = await prisma.workOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WorkOrderFindFirstArgs>(args?: SelectSubset<T, WorkOrderFindFirstArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WorkOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderFindFirstOrThrowArgs} args - Arguments to find a WorkOrder
     * @example
     * // Get one WorkOrder
     * const workOrder = await prisma.workOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WorkOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, WorkOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WorkOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WorkOrders
     * const workOrders = await prisma.workOrder.findMany()
     * 
     * // Get first 10 WorkOrders
     * const workOrders = await prisma.workOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const workOrderWithIdOnly = await prisma.workOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WorkOrderFindManyArgs>(args?: SelectSubset<T, WorkOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WorkOrder.
     * @param {WorkOrderCreateArgs} args - Arguments to create a WorkOrder.
     * @example
     * // Create one WorkOrder
     * const WorkOrder = await prisma.workOrder.create({
     *   data: {
     *     // ... data to create a WorkOrder
     *   }
     * })
     * 
     */
    create<T extends WorkOrderCreateArgs>(args: SelectSubset<T, WorkOrderCreateArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WorkOrders.
     * @param {WorkOrderCreateManyArgs} args - Arguments to create many WorkOrders.
     * @example
     * // Create many WorkOrders
     * const workOrder = await prisma.workOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WorkOrderCreateManyArgs>(args?: SelectSubset<T, WorkOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WorkOrders and returns the data saved in the database.
     * @param {WorkOrderCreateManyAndReturnArgs} args - Arguments to create many WorkOrders.
     * @example
     * // Create many WorkOrders
     * const workOrder = await prisma.workOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WorkOrders and only return the `id`
     * const workOrderWithIdOnly = await prisma.workOrder.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WorkOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, WorkOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WorkOrder.
     * @param {WorkOrderDeleteArgs} args - Arguments to delete one WorkOrder.
     * @example
     * // Delete one WorkOrder
     * const WorkOrder = await prisma.workOrder.delete({
     *   where: {
     *     // ... filter to delete one WorkOrder
     *   }
     * })
     * 
     */
    delete<T extends WorkOrderDeleteArgs>(args: SelectSubset<T, WorkOrderDeleteArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WorkOrder.
     * @param {WorkOrderUpdateArgs} args - Arguments to update one WorkOrder.
     * @example
     * // Update one WorkOrder
     * const workOrder = await prisma.workOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WorkOrderUpdateArgs>(args: SelectSubset<T, WorkOrderUpdateArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WorkOrders.
     * @param {WorkOrderDeleteManyArgs} args - Arguments to filter WorkOrders to delete.
     * @example
     * // Delete a few WorkOrders
     * const { count } = await prisma.workOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WorkOrderDeleteManyArgs>(args?: SelectSubset<T, WorkOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WorkOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WorkOrders
     * const workOrder = await prisma.workOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WorkOrderUpdateManyArgs>(args: SelectSubset<T, WorkOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WorkOrders and returns the data updated in the database.
     * @param {WorkOrderUpdateManyAndReturnArgs} args - Arguments to update many WorkOrders.
     * @example
     * // Update many WorkOrders
     * const workOrder = await prisma.workOrder.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WorkOrders and only return the `id`
     * const workOrderWithIdOnly = await prisma.workOrder.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WorkOrderUpdateManyAndReturnArgs>(args: SelectSubset<T, WorkOrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WorkOrder.
     * @param {WorkOrderUpsertArgs} args - Arguments to update or create a WorkOrder.
     * @example
     * // Update or create a WorkOrder
     * const workOrder = await prisma.workOrder.upsert({
     *   create: {
     *     // ... data to create a WorkOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WorkOrder we want to update
     *   }
     * })
     */
    upsert<T extends WorkOrderUpsertArgs>(args: SelectSubset<T, WorkOrderUpsertArgs<ExtArgs>>): Prisma__WorkOrderClient<$Result.GetResult<Prisma.$WorkOrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WorkOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderCountArgs} args - Arguments to filter WorkOrders to count.
     * @example
     * // Count the number of WorkOrders
     * const count = await prisma.workOrder.count({
     *   where: {
     *     // ... the filter for the WorkOrders we want to count
     *   }
     * })
    **/
    count<T extends WorkOrderCountArgs>(
      args?: Subset<T, WorkOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WorkOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WorkOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WorkOrderAggregateArgs>(args: Subset<T, WorkOrderAggregateArgs>): Prisma.PrismaPromise<GetWorkOrderAggregateType<T>>

    /**
     * Group by WorkOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WorkOrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WorkOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WorkOrderGroupByArgs['orderBy'] }
        : { orderBy?: WorkOrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WorkOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWorkOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WorkOrder model
   */
  readonly fields: WorkOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WorkOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WorkOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    createdBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WorkOrder model
   */
  interface WorkOrderFieldRefs {
    readonly id: FieldRef<"WorkOrder", 'String'>
    readonly vehicleId: FieldRef<"WorkOrder", 'String'>
    readonly type: FieldRef<"WorkOrder", 'WorkOrderType'>
    readonly status: FieldRef<"WorkOrder", 'WorkOrderStatus'>
    readonly description: FieldRef<"WorkOrder", 'String'>
    readonly garage: FieldRef<"WorkOrder", 'String'>
    readonly cost: FieldRef<"WorkOrder", 'Float'>
    readonly mileageAtService: FieldRef<"WorkOrder", 'Float'>
    readonly partsReplaced: FieldRef<"WorkOrder", 'Json'>
    readonly completedAt: FieldRef<"WorkOrder", 'DateTime'>
    readonly createdAt: FieldRef<"WorkOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"WorkOrder", 'DateTime'>
    readonly createdById: FieldRef<"WorkOrder", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WorkOrder findUnique
   */
  export type WorkOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter, which WorkOrder to fetch.
     */
    where: WorkOrderWhereUniqueInput
  }

  /**
   * WorkOrder findUniqueOrThrow
   */
  export type WorkOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter, which WorkOrder to fetch.
     */
    where: WorkOrderWhereUniqueInput
  }

  /**
   * WorkOrder findFirst
   */
  export type WorkOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter, which WorkOrder to fetch.
     */
    where?: WorkOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WorkOrders to fetch.
     */
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WorkOrders.
     */
    cursor?: WorkOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WorkOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WorkOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WorkOrders.
     */
    distinct?: WorkOrderScalarFieldEnum | WorkOrderScalarFieldEnum[]
  }

  /**
   * WorkOrder findFirstOrThrow
   */
  export type WorkOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter, which WorkOrder to fetch.
     */
    where?: WorkOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WorkOrders to fetch.
     */
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WorkOrders.
     */
    cursor?: WorkOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WorkOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WorkOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WorkOrders.
     */
    distinct?: WorkOrderScalarFieldEnum | WorkOrderScalarFieldEnum[]
  }

  /**
   * WorkOrder findMany
   */
  export type WorkOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter, which WorkOrders to fetch.
     */
    where?: WorkOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WorkOrders to fetch.
     */
    orderBy?: WorkOrderOrderByWithRelationInput | WorkOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WorkOrders.
     */
    cursor?: WorkOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WorkOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WorkOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WorkOrders.
     */
    distinct?: WorkOrderScalarFieldEnum | WorkOrderScalarFieldEnum[]
  }

  /**
   * WorkOrder create
   */
  export type WorkOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a WorkOrder.
     */
    data: XOR<WorkOrderCreateInput, WorkOrderUncheckedCreateInput>
  }

  /**
   * WorkOrder createMany
   */
  export type WorkOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WorkOrders.
     */
    data: WorkOrderCreateManyInput | WorkOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WorkOrder createManyAndReturn
   */
  export type WorkOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * The data used to create many WorkOrders.
     */
    data: WorkOrderCreateManyInput | WorkOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WorkOrder update
   */
  export type WorkOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a WorkOrder.
     */
    data: XOR<WorkOrderUpdateInput, WorkOrderUncheckedUpdateInput>
    /**
     * Choose, which WorkOrder to update.
     */
    where: WorkOrderWhereUniqueInput
  }

  /**
   * WorkOrder updateMany
   */
  export type WorkOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WorkOrders.
     */
    data: XOR<WorkOrderUpdateManyMutationInput, WorkOrderUncheckedUpdateManyInput>
    /**
     * Filter which WorkOrders to update
     */
    where?: WorkOrderWhereInput
    /**
     * Limit how many WorkOrders to update.
     */
    limit?: number
  }

  /**
   * WorkOrder updateManyAndReturn
   */
  export type WorkOrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * The data used to update WorkOrders.
     */
    data: XOR<WorkOrderUpdateManyMutationInput, WorkOrderUncheckedUpdateManyInput>
    /**
     * Filter which WorkOrders to update
     */
    where?: WorkOrderWhereInput
    /**
     * Limit how many WorkOrders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WorkOrder upsert
   */
  export type WorkOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the WorkOrder to update in case it exists.
     */
    where: WorkOrderWhereUniqueInput
    /**
     * In case the WorkOrder found by the `where` argument doesn't exist, create a new WorkOrder with this data.
     */
    create: XOR<WorkOrderCreateInput, WorkOrderUncheckedCreateInput>
    /**
     * In case the WorkOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WorkOrderUpdateInput, WorkOrderUncheckedUpdateInput>
  }

  /**
   * WorkOrder delete
   */
  export type WorkOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
    /**
     * Filter which WorkOrder to delete.
     */
    where: WorkOrderWhereUniqueInput
  }

  /**
   * WorkOrder deleteMany
   */
  export type WorkOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WorkOrders to delete
     */
    where?: WorkOrderWhereInput
    /**
     * Limit how many WorkOrders to delete.
     */
    limit?: number
  }

  /**
   * WorkOrder without action
   */
  export type WorkOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WorkOrder
     */
    select?: WorkOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WorkOrder
     */
    omit?: WorkOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WorkOrderInclude<ExtArgs> | null
  }


  /**
   * Model MaintenanceSchedule
   */

  export type AggregateMaintenanceSchedule = {
    _count: MaintenanceScheduleCountAggregateOutputType | null
    _avg: MaintenanceScheduleAvgAggregateOutputType | null
    _sum: MaintenanceScheduleSumAggregateOutputType | null
    _min: MaintenanceScheduleMinAggregateOutputType | null
    _max: MaintenanceScheduleMaxAggregateOutputType | null
  }

  export type MaintenanceScheduleAvgAggregateOutputType = {
    intervalValue: number | null
    lastServiceMileage: number | null
    nextDueMileage: number | null
  }

  export type MaintenanceScheduleSumAggregateOutputType = {
    intervalValue: number | null
    lastServiceMileage: number | null
    nextDueMileage: number | null
  }

  export type MaintenanceScheduleMinAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    intervalType: $Enums.IntervalType | null
    intervalValue: number | null
    lastServiceMileage: number | null
    lastServiceDate: Date | null
    nextDueMileage: number | null
    nextDueDate: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MaintenanceScheduleMaxAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    intervalType: $Enums.IntervalType | null
    intervalValue: number | null
    lastServiceMileage: number | null
    lastServiceDate: Date | null
    nextDueMileage: number | null
    nextDueDate: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MaintenanceScheduleCountAggregateOutputType = {
    id: number
    vehicleId: number
    intervalType: number
    intervalValue: number
    lastServiceMileage: number
    lastServiceDate: number
    nextDueMileage: number
    nextDueDate: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MaintenanceScheduleAvgAggregateInputType = {
    intervalValue?: true
    lastServiceMileage?: true
    nextDueMileage?: true
  }

  export type MaintenanceScheduleSumAggregateInputType = {
    intervalValue?: true
    lastServiceMileage?: true
    nextDueMileage?: true
  }

  export type MaintenanceScheduleMinAggregateInputType = {
    id?: true
    vehicleId?: true
    intervalType?: true
    intervalValue?: true
    lastServiceMileage?: true
    lastServiceDate?: true
    nextDueMileage?: true
    nextDueDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MaintenanceScheduleMaxAggregateInputType = {
    id?: true
    vehicleId?: true
    intervalType?: true
    intervalValue?: true
    lastServiceMileage?: true
    lastServiceDate?: true
    nextDueMileage?: true
    nextDueDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MaintenanceScheduleCountAggregateInputType = {
    id?: true
    vehicleId?: true
    intervalType?: true
    intervalValue?: true
    lastServiceMileage?: true
    lastServiceDate?: true
    nextDueMileage?: true
    nextDueDate?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MaintenanceScheduleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaintenanceSchedule to aggregate.
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceSchedules to fetch.
     */
    orderBy?: MaintenanceScheduleOrderByWithRelationInput | MaintenanceScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaintenanceScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MaintenanceSchedules
    **/
    _count?: true | MaintenanceScheduleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MaintenanceScheduleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MaintenanceScheduleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaintenanceScheduleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaintenanceScheduleMaxAggregateInputType
  }

  export type GetMaintenanceScheduleAggregateType<T extends MaintenanceScheduleAggregateArgs> = {
        [P in keyof T & keyof AggregateMaintenanceSchedule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaintenanceSchedule[P]>
      : GetScalarType<T[P], AggregateMaintenanceSchedule[P]>
  }




  export type MaintenanceScheduleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaintenanceScheduleWhereInput
    orderBy?: MaintenanceScheduleOrderByWithAggregationInput | MaintenanceScheduleOrderByWithAggregationInput[]
    by: MaintenanceScheduleScalarFieldEnum[] | MaintenanceScheduleScalarFieldEnum
    having?: MaintenanceScheduleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaintenanceScheduleCountAggregateInputType | true
    _avg?: MaintenanceScheduleAvgAggregateInputType
    _sum?: MaintenanceScheduleSumAggregateInputType
    _min?: MaintenanceScheduleMinAggregateInputType
    _max?: MaintenanceScheduleMaxAggregateInputType
  }

  export type MaintenanceScheduleGroupByOutputType = {
    id: string
    vehicleId: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage: number | null
    lastServiceDate: Date | null
    nextDueMileage: number | null
    nextDueDate: Date | null
    createdAt: Date
    updatedAt: Date
    _count: MaintenanceScheduleCountAggregateOutputType | null
    _avg: MaintenanceScheduleAvgAggregateOutputType | null
    _sum: MaintenanceScheduleSumAggregateOutputType | null
    _min: MaintenanceScheduleMinAggregateOutputType | null
    _max: MaintenanceScheduleMaxAggregateOutputType | null
  }

  type GetMaintenanceScheduleGroupByPayload<T extends MaintenanceScheduleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaintenanceScheduleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaintenanceScheduleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaintenanceScheduleGroupByOutputType[P]>
            : GetScalarType<T[P], MaintenanceScheduleGroupByOutputType[P]>
        }
      >
    >


  export type MaintenanceScheduleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    intervalType?: boolean
    intervalValue?: boolean
    lastServiceMileage?: boolean
    lastServiceDate?: boolean
    nextDueMileage?: boolean
    nextDueDate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceSchedule"]>

  export type MaintenanceScheduleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    intervalType?: boolean
    intervalValue?: boolean
    lastServiceMileage?: boolean
    lastServiceDate?: boolean
    nextDueMileage?: boolean
    nextDueDate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceSchedule"]>

  export type MaintenanceScheduleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    intervalType?: boolean
    intervalValue?: boolean
    lastServiceMileage?: boolean
    lastServiceDate?: boolean
    nextDueMileage?: boolean
    nextDueDate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceSchedule"]>

  export type MaintenanceScheduleSelectScalar = {
    id?: boolean
    vehicleId?: boolean
    intervalType?: boolean
    intervalValue?: boolean
    lastServiceMileage?: boolean
    lastServiceDate?: boolean
    nextDueMileage?: boolean
    nextDueDate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MaintenanceScheduleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vehicleId" | "intervalType" | "intervalValue" | "lastServiceMileage" | "lastServiceDate" | "nextDueMileage" | "nextDueDate" | "createdAt" | "updatedAt", ExtArgs["result"]["maintenanceSchedule"]>
  export type MaintenanceScheduleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type MaintenanceScheduleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type MaintenanceScheduleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }

  export type $MaintenanceSchedulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MaintenanceSchedule"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vehicleId: string
      intervalType: $Enums.IntervalType
      intervalValue: number
      lastServiceMileage: number | null
      lastServiceDate: Date | null
      nextDueMileage: number | null
      nextDueDate: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["maintenanceSchedule"]>
    composites: {}
  }

  type MaintenanceScheduleGetPayload<S extends boolean | null | undefined | MaintenanceScheduleDefaultArgs> = $Result.GetResult<Prisma.$MaintenanceSchedulePayload, S>

  type MaintenanceScheduleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaintenanceScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaintenanceScheduleCountAggregateInputType | true
    }

  export interface MaintenanceScheduleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MaintenanceSchedule'], meta: { name: 'MaintenanceSchedule' } }
    /**
     * Find zero or one MaintenanceSchedule that matches the filter.
     * @param {MaintenanceScheduleFindUniqueArgs} args - Arguments to find a MaintenanceSchedule
     * @example
     * // Get one MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaintenanceScheduleFindUniqueArgs>(args: SelectSubset<T, MaintenanceScheduleFindUniqueArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MaintenanceSchedule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaintenanceScheduleFindUniqueOrThrowArgs} args - Arguments to find a MaintenanceSchedule
     * @example
     * // Get one MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaintenanceScheduleFindUniqueOrThrowArgs>(args: SelectSubset<T, MaintenanceScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaintenanceSchedule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleFindFirstArgs} args - Arguments to find a MaintenanceSchedule
     * @example
     * // Get one MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaintenanceScheduleFindFirstArgs>(args?: SelectSubset<T, MaintenanceScheduleFindFirstArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaintenanceSchedule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleFindFirstOrThrowArgs} args - Arguments to find a MaintenanceSchedule
     * @example
     * // Get one MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaintenanceScheduleFindFirstOrThrowArgs>(args?: SelectSubset<T, MaintenanceScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MaintenanceSchedules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MaintenanceSchedules
     * const maintenanceSchedules = await prisma.maintenanceSchedule.findMany()
     * 
     * // Get first 10 MaintenanceSchedules
     * const maintenanceSchedules = await prisma.maintenanceSchedule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const maintenanceScheduleWithIdOnly = await prisma.maintenanceSchedule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaintenanceScheduleFindManyArgs>(args?: SelectSubset<T, MaintenanceScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MaintenanceSchedule.
     * @param {MaintenanceScheduleCreateArgs} args - Arguments to create a MaintenanceSchedule.
     * @example
     * // Create one MaintenanceSchedule
     * const MaintenanceSchedule = await prisma.maintenanceSchedule.create({
     *   data: {
     *     // ... data to create a MaintenanceSchedule
     *   }
     * })
     * 
     */
    create<T extends MaintenanceScheduleCreateArgs>(args: SelectSubset<T, MaintenanceScheduleCreateArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MaintenanceSchedules.
     * @param {MaintenanceScheduleCreateManyArgs} args - Arguments to create many MaintenanceSchedules.
     * @example
     * // Create many MaintenanceSchedules
     * const maintenanceSchedule = await prisma.maintenanceSchedule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaintenanceScheduleCreateManyArgs>(args?: SelectSubset<T, MaintenanceScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MaintenanceSchedules and returns the data saved in the database.
     * @param {MaintenanceScheduleCreateManyAndReturnArgs} args - Arguments to create many MaintenanceSchedules.
     * @example
     * // Create many MaintenanceSchedules
     * const maintenanceSchedule = await prisma.maintenanceSchedule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MaintenanceSchedules and only return the `id`
     * const maintenanceScheduleWithIdOnly = await prisma.maintenanceSchedule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaintenanceScheduleCreateManyAndReturnArgs>(args?: SelectSubset<T, MaintenanceScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MaintenanceSchedule.
     * @param {MaintenanceScheduleDeleteArgs} args - Arguments to delete one MaintenanceSchedule.
     * @example
     * // Delete one MaintenanceSchedule
     * const MaintenanceSchedule = await prisma.maintenanceSchedule.delete({
     *   where: {
     *     // ... filter to delete one MaintenanceSchedule
     *   }
     * })
     * 
     */
    delete<T extends MaintenanceScheduleDeleteArgs>(args: SelectSubset<T, MaintenanceScheduleDeleteArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MaintenanceSchedule.
     * @param {MaintenanceScheduleUpdateArgs} args - Arguments to update one MaintenanceSchedule.
     * @example
     * // Update one MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaintenanceScheduleUpdateArgs>(args: SelectSubset<T, MaintenanceScheduleUpdateArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MaintenanceSchedules.
     * @param {MaintenanceScheduleDeleteManyArgs} args - Arguments to filter MaintenanceSchedules to delete.
     * @example
     * // Delete a few MaintenanceSchedules
     * const { count } = await prisma.maintenanceSchedule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaintenanceScheduleDeleteManyArgs>(args?: SelectSubset<T, MaintenanceScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaintenanceSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MaintenanceSchedules
     * const maintenanceSchedule = await prisma.maintenanceSchedule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaintenanceScheduleUpdateManyArgs>(args: SelectSubset<T, MaintenanceScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaintenanceSchedules and returns the data updated in the database.
     * @param {MaintenanceScheduleUpdateManyAndReturnArgs} args - Arguments to update many MaintenanceSchedules.
     * @example
     * // Update many MaintenanceSchedules
     * const maintenanceSchedule = await prisma.maintenanceSchedule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MaintenanceSchedules and only return the `id`
     * const maintenanceScheduleWithIdOnly = await prisma.maintenanceSchedule.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MaintenanceScheduleUpdateManyAndReturnArgs>(args: SelectSubset<T, MaintenanceScheduleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MaintenanceSchedule.
     * @param {MaintenanceScheduleUpsertArgs} args - Arguments to update or create a MaintenanceSchedule.
     * @example
     * // Update or create a MaintenanceSchedule
     * const maintenanceSchedule = await prisma.maintenanceSchedule.upsert({
     *   create: {
     *     // ... data to create a MaintenanceSchedule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MaintenanceSchedule we want to update
     *   }
     * })
     */
    upsert<T extends MaintenanceScheduleUpsertArgs>(args: SelectSubset<T, MaintenanceScheduleUpsertArgs<ExtArgs>>): Prisma__MaintenanceScheduleClient<$Result.GetResult<Prisma.$MaintenanceSchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MaintenanceSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleCountArgs} args - Arguments to filter MaintenanceSchedules to count.
     * @example
     * // Count the number of MaintenanceSchedules
     * const count = await prisma.maintenanceSchedule.count({
     *   where: {
     *     // ... the filter for the MaintenanceSchedules we want to count
     *   }
     * })
    **/
    count<T extends MaintenanceScheduleCountArgs>(
      args?: Subset<T, MaintenanceScheduleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaintenanceScheduleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MaintenanceSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MaintenanceScheduleAggregateArgs>(args: Subset<T, MaintenanceScheduleAggregateArgs>): Prisma.PrismaPromise<GetMaintenanceScheduleAggregateType<T>>

    /**
     * Group by MaintenanceSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceScheduleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MaintenanceScheduleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaintenanceScheduleGroupByArgs['orderBy'] }
        : { orderBy?: MaintenanceScheduleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MaintenanceScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaintenanceScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MaintenanceSchedule model
   */
  readonly fields: MaintenanceScheduleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MaintenanceSchedule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaintenanceScheduleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MaintenanceSchedule model
   */
  interface MaintenanceScheduleFieldRefs {
    readonly id: FieldRef<"MaintenanceSchedule", 'String'>
    readonly vehicleId: FieldRef<"MaintenanceSchedule", 'String'>
    readonly intervalType: FieldRef<"MaintenanceSchedule", 'IntervalType'>
    readonly intervalValue: FieldRef<"MaintenanceSchedule", 'Float'>
    readonly lastServiceMileage: FieldRef<"MaintenanceSchedule", 'Float'>
    readonly lastServiceDate: FieldRef<"MaintenanceSchedule", 'DateTime'>
    readonly nextDueMileage: FieldRef<"MaintenanceSchedule", 'Float'>
    readonly nextDueDate: FieldRef<"MaintenanceSchedule", 'DateTime'>
    readonly createdAt: FieldRef<"MaintenanceSchedule", 'DateTime'>
    readonly updatedAt: FieldRef<"MaintenanceSchedule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MaintenanceSchedule findUnique
   */
  export type MaintenanceScheduleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceSchedule to fetch.
     */
    where: MaintenanceScheduleWhereUniqueInput
  }

  /**
   * MaintenanceSchedule findUniqueOrThrow
   */
  export type MaintenanceScheduleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceSchedule to fetch.
     */
    where: MaintenanceScheduleWhereUniqueInput
  }

  /**
   * MaintenanceSchedule findFirst
   */
  export type MaintenanceScheduleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceSchedule to fetch.
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceSchedules to fetch.
     */
    orderBy?: MaintenanceScheduleOrderByWithRelationInput | MaintenanceScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaintenanceSchedules.
     */
    cursor?: MaintenanceScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceSchedules.
     */
    distinct?: MaintenanceScheduleScalarFieldEnum | MaintenanceScheduleScalarFieldEnum[]
  }

  /**
   * MaintenanceSchedule findFirstOrThrow
   */
  export type MaintenanceScheduleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceSchedule to fetch.
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceSchedules to fetch.
     */
    orderBy?: MaintenanceScheduleOrderByWithRelationInput | MaintenanceScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaintenanceSchedules.
     */
    cursor?: MaintenanceScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceSchedules.
     */
    distinct?: MaintenanceScheduleScalarFieldEnum | MaintenanceScheduleScalarFieldEnum[]
  }

  /**
   * MaintenanceSchedule findMany
   */
  export type MaintenanceScheduleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceSchedules to fetch.
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceSchedules to fetch.
     */
    orderBy?: MaintenanceScheduleOrderByWithRelationInput | MaintenanceScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MaintenanceSchedules.
     */
    cursor?: MaintenanceScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceSchedules.
     */
    distinct?: MaintenanceScheduleScalarFieldEnum | MaintenanceScheduleScalarFieldEnum[]
  }

  /**
   * MaintenanceSchedule create
   */
  export type MaintenanceScheduleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * The data needed to create a MaintenanceSchedule.
     */
    data: XOR<MaintenanceScheduleCreateInput, MaintenanceScheduleUncheckedCreateInput>
  }

  /**
   * MaintenanceSchedule createMany
   */
  export type MaintenanceScheduleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MaintenanceSchedules.
     */
    data: MaintenanceScheduleCreateManyInput | MaintenanceScheduleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaintenanceSchedule createManyAndReturn
   */
  export type MaintenanceScheduleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * The data used to create many MaintenanceSchedules.
     */
    data: MaintenanceScheduleCreateManyInput | MaintenanceScheduleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaintenanceSchedule update
   */
  export type MaintenanceScheduleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * The data needed to update a MaintenanceSchedule.
     */
    data: XOR<MaintenanceScheduleUpdateInput, MaintenanceScheduleUncheckedUpdateInput>
    /**
     * Choose, which MaintenanceSchedule to update.
     */
    where: MaintenanceScheduleWhereUniqueInput
  }

  /**
   * MaintenanceSchedule updateMany
   */
  export type MaintenanceScheduleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MaintenanceSchedules.
     */
    data: XOR<MaintenanceScheduleUpdateManyMutationInput, MaintenanceScheduleUncheckedUpdateManyInput>
    /**
     * Filter which MaintenanceSchedules to update
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * Limit how many MaintenanceSchedules to update.
     */
    limit?: number
  }

  /**
   * MaintenanceSchedule updateManyAndReturn
   */
  export type MaintenanceScheduleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * The data used to update MaintenanceSchedules.
     */
    data: XOR<MaintenanceScheduleUpdateManyMutationInput, MaintenanceScheduleUncheckedUpdateManyInput>
    /**
     * Filter which MaintenanceSchedules to update
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * Limit how many MaintenanceSchedules to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaintenanceSchedule upsert
   */
  export type MaintenanceScheduleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * The filter to search for the MaintenanceSchedule to update in case it exists.
     */
    where: MaintenanceScheduleWhereUniqueInput
    /**
     * In case the MaintenanceSchedule found by the `where` argument doesn't exist, create a new MaintenanceSchedule with this data.
     */
    create: XOR<MaintenanceScheduleCreateInput, MaintenanceScheduleUncheckedCreateInput>
    /**
     * In case the MaintenanceSchedule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaintenanceScheduleUpdateInput, MaintenanceScheduleUncheckedUpdateInput>
  }

  /**
   * MaintenanceSchedule delete
   */
  export type MaintenanceScheduleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
    /**
     * Filter which MaintenanceSchedule to delete.
     */
    where: MaintenanceScheduleWhereUniqueInput
  }

  /**
   * MaintenanceSchedule deleteMany
   */
  export type MaintenanceScheduleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaintenanceSchedules to delete
     */
    where?: MaintenanceScheduleWhereInput
    /**
     * Limit how many MaintenanceSchedules to delete.
     */
    limit?: number
  }

  /**
   * MaintenanceSchedule without action
   */
  export type MaintenanceScheduleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceSchedule
     */
    select?: MaintenanceScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceSchedule
     */
    omit?: MaintenanceScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceScheduleInclude<ExtArgs> | null
  }


  /**
   * Model FuelRecord
   */

  export type AggregateFuelRecord = {
    _count: FuelRecordCountAggregateOutputType | null
    _avg: FuelRecordAvgAggregateOutputType | null
    _sum: FuelRecordSumAggregateOutputType | null
    _min: FuelRecordMinAggregateOutputType | null
    _max: FuelRecordMaxAggregateOutputType | null
  }

  export type FuelRecordAvgAggregateOutputType = {
    liters: number | null
    amount: number | null
    mileageAtFill: number | null
  }

  export type FuelRecordSumAggregateOutputType = {
    liters: number | null
    amount: number | null
    mileageAtFill: number | null
  }

  export type FuelRecordMinAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    date: Date | null
    liters: number | null
    amount: number | null
    mileageAtFill: number | null
    station: string | null
    source: $Enums.FuelSource | null
    createdAt: Date | null
    createdById: string | null
  }

  export type FuelRecordMaxAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    date: Date | null
    liters: number | null
    amount: number | null
    mileageAtFill: number | null
    station: string | null
    source: $Enums.FuelSource | null
    createdAt: Date | null
    createdById: string | null
  }

  export type FuelRecordCountAggregateOutputType = {
    id: number
    vehicleId: number
    date: number
    liters: number
    amount: number
    mileageAtFill: number
    station: number
    source: number
    createdAt: number
    createdById: number
    _all: number
  }


  export type FuelRecordAvgAggregateInputType = {
    liters?: true
    amount?: true
    mileageAtFill?: true
  }

  export type FuelRecordSumAggregateInputType = {
    liters?: true
    amount?: true
    mileageAtFill?: true
  }

  export type FuelRecordMinAggregateInputType = {
    id?: true
    vehicleId?: true
    date?: true
    liters?: true
    amount?: true
    mileageAtFill?: true
    station?: true
    source?: true
    createdAt?: true
    createdById?: true
  }

  export type FuelRecordMaxAggregateInputType = {
    id?: true
    vehicleId?: true
    date?: true
    liters?: true
    amount?: true
    mileageAtFill?: true
    station?: true
    source?: true
    createdAt?: true
    createdById?: true
  }

  export type FuelRecordCountAggregateInputType = {
    id?: true
    vehicleId?: true
    date?: true
    liters?: true
    amount?: true
    mileageAtFill?: true
    station?: true
    source?: true
    createdAt?: true
    createdById?: true
    _all?: true
  }

  export type FuelRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelRecord to aggregate.
     */
    where?: FuelRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelRecords to fetch.
     */
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FuelRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FuelRecords
    **/
    _count?: true | FuelRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FuelRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FuelRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FuelRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FuelRecordMaxAggregateInputType
  }

  export type GetFuelRecordAggregateType<T extends FuelRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateFuelRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFuelRecord[P]>
      : GetScalarType<T[P], AggregateFuelRecord[P]>
  }




  export type FuelRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelRecordWhereInput
    orderBy?: FuelRecordOrderByWithAggregationInput | FuelRecordOrderByWithAggregationInput[]
    by: FuelRecordScalarFieldEnum[] | FuelRecordScalarFieldEnum
    having?: FuelRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FuelRecordCountAggregateInputType | true
    _avg?: FuelRecordAvgAggregateInputType
    _sum?: FuelRecordSumAggregateInputType
    _min?: FuelRecordMinAggregateInputType
    _max?: FuelRecordMaxAggregateInputType
  }

  export type FuelRecordGroupByOutputType = {
    id: string
    vehicleId: string
    date: Date
    liters: number
    amount: number
    mileageAtFill: number
    station: string | null
    source: $Enums.FuelSource
    createdAt: Date
    createdById: string
    _count: FuelRecordCountAggregateOutputType | null
    _avg: FuelRecordAvgAggregateOutputType | null
    _sum: FuelRecordSumAggregateOutputType | null
    _min: FuelRecordMinAggregateOutputType | null
    _max: FuelRecordMaxAggregateOutputType | null
  }

  type GetFuelRecordGroupByPayload<T extends FuelRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FuelRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FuelRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FuelRecordGroupByOutputType[P]>
            : GetScalarType<T[P], FuelRecordGroupByOutputType[P]>
        }
      >
    >


  export type FuelRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    date?: boolean
    liters?: boolean
    amount?: boolean
    mileageAtFill?: boolean
    station?: boolean
    source?: boolean
    createdAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelRecord"]>

  export type FuelRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    date?: boolean
    liters?: boolean
    amount?: boolean
    mileageAtFill?: boolean
    station?: boolean
    source?: boolean
    createdAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelRecord"]>

  export type FuelRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    date?: boolean
    liters?: boolean
    amount?: boolean
    mileageAtFill?: boolean
    station?: boolean
    source?: boolean
    createdAt?: boolean
    createdById?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelRecord"]>

  export type FuelRecordSelectScalar = {
    id?: boolean
    vehicleId?: boolean
    date?: boolean
    liters?: boolean
    amount?: boolean
    mileageAtFill?: boolean
    station?: boolean
    source?: boolean
    createdAt?: boolean
    createdById?: boolean
  }

  export type FuelRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vehicleId" | "date" | "liters" | "amount" | "mileageAtFill" | "station" | "source" | "createdAt" | "createdById", ExtArgs["result"]["fuelRecord"]>
  export type FuelRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type FuelRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type FuelRecordIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $FuelRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FuelRecord"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
      createdBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vehicleId: string
      date: Date
      liters: number
      amount: number
      mileageAtFill: number
      station: string | null
      source: $Enums.FuelSource
      createdAt: Date
      createdById: string
    }, ExtArgs["result"]["fuelRecord"]>
    composites: {}
  }

  type FuelRecordGetPayload<S extends boolean | null | undefined | FuelRecordDefaultArgs> = $Result.GetResult<Prisma.$FuelRecordPayload, S>

  type FuelRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FuelRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FuelRecordCountAggregateInputType | true
    }

  export interface FuelRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FuelRecord'], meta: { name: 'FuelRecord' } }
    /**
     * Find zero or one FuelRecord that matches the filter.
     * @param {FuelRecordFindUniqueArgs} args - Arguments to find a FuelRecord
     * @example
     * // Get one FuelRecord
     * const fuelRecord = await prisma.fuelRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FuelRecordFindUniqueArgs>(args: SelectSubset<T, FuelRecordFindUniqueArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FuelRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FuelRecordFindUniqueOrThrowArgs} args - Arguments to find a FuelRecord
     * @example
     * // Get one FuelRecord
     * const fuelRecord = await prisma.fuelRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FuelRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, FuelRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordFindFirstArgs} args - Arguments to find a FuelRecord
     * @example
     * // Get one FuelRecord
     * const fuelRecord = await prisma.fuelRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FuelRecordFindFirstArgs>(args?: SelectSubset<T, FuelRecordFindFirstArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordFindFirstOrThrowArgs} args - Arguments to find a FuelRecord
     * @example
     * // Get one FuelRecord
     * const fuelRecord = await prisma.fuelRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FuelRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, FuelRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FuelRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FuelRecords
     * const fuelRecords = await prisma.fuelRecord.findMany()
     * 
     * // Get first 10 FuelRecords
     * const fuelRecords = await prisma.fuelRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fuelRecordWithIdOnly = await prisma.fuelRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FuelRecordFindManyArgs>(args?: SelectSubset<T, FuelRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FuelRecord.
     * @param {FuelRecordCreateArgs} args - Arguments to create a FuelRecord.
     * @example
     * // Create one FuelRecord
     * const FuelRecord = await prisma.fuelRecord.create({
     *   data: {
     *     // ... data to create a FuelRecord
     *   }
     * })
     * 
     */
    create<T extends FuelRecordCreateArgs>(args: SelectSubset<T, FuelRecordCreateArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FuelRecords.
     * @param {FuelRecordCreateManyArgs} args - Arguments to create many FuelRecords.
     * @example
     * // Create many FuelRecords
     * const fuelRecord = await prisma.fuelRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FuelRecordCreateManyArgs>(args?: SelectSubset<T, FuelRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FuelRecords and returns the data saved in the database.
     * @param {FuelRecordCreateManyAndReturnArgs} args - Arguments to create many FuelRecords.
     * @example
     * // Create many FuelRecords
     * const fuelRecord = await prisma.fuelRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FuelRecords and only return the `id`
     * const fuelRecordWithIdOnly = await prisma.fuelRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FuelRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, FuelRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FuelRecord.
     * @param {FuelRecordDeleteArgs} args - Arguments to delete one FuelRecord.
     * @example
     * // Delete one FuelRecord
     * const FuelRecord = await prisma.fuelRecord.delete({
     *   where: {
     *     // ... filter to delete one FuelRecord
     *   }
     * })
     * 
     */
    delete<T extends FuelRecordDeleteArgs>(args: SelectSubset<T, FuelRecordDeleteArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FuelRecord.
     * @param {FuelRecordUpdateArgs} args - Arguments to update one FuelRecord.
     * @example
     * // Update one FuelRecord
     * const fuelRecord = await prisma.fuelRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FuelRecordUpdateArgs>(args: SelectSubset<T, FuelRecordUpdateArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FuelRecords.
     * @param {FuelRecordDeleteManyArgs} args - Arguments to filter FuelRecords to delete.
     * @example
     * // Delete a few FuelRecords
     * const { count } = await prisma.fuelRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FuelRecordDeleteManyArgs>(args?: SelectSubset<T, FuelRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FuelRecords
     * const fuelRecord = await prisma.fuelRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FuelRecordUpdateManyArgs>(args: SelectSubset<T, FuelRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelRecords and returns the data updated in the database.
     * @param {FuelRecordUpdateManyAndReturnArgs} args - Arguments to update many FuelRecords.
     * @example
     * // Update many FuelRecords
     * const fuelRecord = await prisma.fuelRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FuelRecords and only return the `id`
     * const fuelRecordWithIdOnly = await prisma.fuelRecord.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FuelRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, FuelRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FuelRecord.
     * @param {FuelRecordUpsertArgs} args - Arguments to update or create a FuelRecord.
     * @example
     * // Update or create a FuelRecord
     * const fuelRecord = await prisma.fuelRecord.upsert({
     *   create: {
     *     // ... data to create a FuelRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FuelRecord we want to update
     *   }
     * })
     */
    upsert<T extends FuelRecordUpsertArgs>(args: SelectSubset<T, FuelRecordUpsertArgs<ExtArgs>>): Prisma__FuelRecordClient<$Result.GetResult<Prisma.$FuelRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FuelRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordCountArgs} args - Arguments to filter FuelRecords to count.
     * @example
     * // Count the number of FuelRecords
     * const count = await prisma.fuelRecord.count({
     *   where: {
     *     // ... the filter for the FuelRecords we want to count
     *   }
     * })
    **/
    count<T extends FuelRecordCountArgs>(
      args?: Subset<T, FuelRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FuelRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FuelRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FuelRecordAggregateArgs>(args: Subset<T, FuelRecordAggregateArgs>): Prisma.PrismaPromise<GetFuelRecordAggregateType<T>>

    /**
     * Group by FuelRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FuelRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FuelRecordGroupByArgs['orderBy'] }
        : { orderBy?: FuelRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FuelRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFuelRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FuelRecord model
   */
  readonly fields: FuelRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FuelRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FuelRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    createdBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FuelRecord model
   */
  interface FuelRecordFieldRefs {
    readonly id: FieldRef<"FuelRecord", 'String'>
    readonly vehicleId: FieldRef<"FuelRecord", 'String'>
    readonly date: FieldRef<"FuelRecord", 'DateTime'>
    readonly liters: FieldRef<"FuelRecord", 'Float'>
    readonly amount: FieldRef<"FuelRecord", 'Float'>
    readonly mileageAtFill: FieldRef<"FuelRecord", 'Float'>
    readonly station: FieldRef<"FuelRecord", 'String'>
    readonly source: FieldRef<"FuelRecord", 'FuelSource'>
    readonly createdAt: FieldRef<"FuelRecord", 'DateTime'>
    readonly createdById: FieldRef<"FuelRecord", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FuelRecord findUnique
   */
  export type FuelRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter, which FuelRecord to fetch.
     */
    where: FuelRecordWhereUniqueInput
  }

  /**
   * FuelRecord findUniqueOrThrow
   */
  export type FuelRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter, which FuelRecord to fetch.
     */
    where: FuelRecordWhereUniqueInput
  }

  /**
   * FuelRecord findFirst
   */
  export type FuelRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter, which FuelRecord to fetch.
     */
    where?: FuelRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelRecords to fetch.
     */
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelRecords.
     */
    cursor?: FuelRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelRecords.
     */
    distinct?: FuelRecordScalarFieldEnum | FuelRecordScalarFieldEnum[]
  }

  /**
   * FuelRecord findFirstOrThrow
   */
  export type FuelRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter, which FuelRecord to fetch.
     */
    where?: FuelRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelRecords to fetch.
     */
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelRecords.
     */
    cursor?: FuelRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelRecords.
     */
    distinct?: FuelRecordScalarFieldEnum | FuelRecordScalarFieldEnum[]
  }

  /**
   * FuelRecord findMany
   */
  export type FuelRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter, which FuelRecords to fetch.
     */
    where?: FuelRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelRecords to fetch.
     */
    orderBy?: FuelRecordOrderByWithRelationInput | FuelRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FuelRecords.
     */
    cursor?: FuelRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelRecords.
     */
    distinct?: FuelRecordScalarFieldEnum | FuelRecordScalarFieldEnum[]
  }

  /**
   * FuelRecord create
   */
  export type FuelRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a FuelRecord.
     */
    data: XOR<FuelRecordCreateInput, FuelRecordUncheckedCreateInput>
  }

  /**
   * FuelRecord createMany
   */
  export type FuelRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FuelRecords.
     */
    data: FuelRecordCreateManyInput | FuelRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FuelRecord createManyAndReturn
   */
  export type FuelRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * The data used to create many FuelRecords.
     */
    data: FuelRecordCreateManyInput | FuelRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FuelRecord update
   */
  export type FuelRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a FuelRecord.
     */
    data: XOR<FuelRecordUpdateInput, FuelRecordUncheckedUpdateInput>
    /**
     * Choose, which FuelRecord to update.
     */
    where: FuelRecordWhereUniqueInput
  }

  /**
   * FuelRecord updateMany
   */
  export type FuelRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FuelRecords.
     */
    data: XOR<FuelRecordUpdateManyMutationInput, FuelRecordUncheckedUpdateManyInput>
    /**
     * Filter which FuelRecords to update
     */
    where?: FuelRecordWhereInput
    /**
     * Limit how many FuelRecords to update.
     */
    limit?: number
  }

  /**
   * FuelRecord updateManyAndReturn
   */
  export type FuelRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * The data used to update FuelRecords.
     */
    data: XOR<FuelRecordUpdateManyMutationInput, FuelRecordUncheckedUpdateManyInput>
    /**
     * Filter which FuelRecords to update
     */
    where?: FuelRecordWhereInput
    /**
     * Limit how many FuelRecords to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FuelRecord upsert
   */
  export type FuelRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the FuelRecord to update in case it exists.
     */
    where: FuelRecordWhereUniqueInput
    /**
     * In case the FuelRecord found by the `where` argument doesn't exist, create a new FuelRecord with this data.
     */
    create: XOR<FuelRecordCreateInput, FuelRecordUncheckedCreateInput>
    /**
     * In case the FuelRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FuelRecordUpdateInput, FuelRecordUncheckedUpdateInput>
  }

  /**
   * FuelRecord delete
   */
  export type FuelRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
    /**
     * Filter which FuelRecord to delete.
     */
    where: FuelRecordWhereUniqueInput
  }

  /**
   * FuelRecord deleteMany
   */
  export type FuelRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelRecords to delete
     */
    where?: FuelRecordWhereInput
    /**
     * Limit how many FuelRecords to delete.
     */
    limit?: number
  }

  /**
   * FuelRecord without action
   */
  export type FuelRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelRecord
     */
    select?: FuelRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelRecord
     */
    omit?: FuelRecordOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelRecordInclude<ExtArgs> | null
  }


  /**
   * Model Alert
   */

  export type AggregateAlert = {
    _count: AlertCountAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  export type AlertMinAggregateOutputType = {
    id: string | null
    type: $Enums.AlertType | null
    relatedVehicleId: string | null
    severity: $Enums.AlertSeverity | null
    message: string | null
    isRead: boolean | null
    createdAt: Date | null
  }

  export type AlertMaxAggregateOutputType = {
    id: string | null
    type: $Enums.AlertType | null
    relatedVehicleId: string | null
    severity: $Enums.AlertSeverity | null
    message: string | null
    isRead: boolean | null
    createdAt: Date | null
  }

  export type AlertCountAggregateOutputType = {
    id: number
    type: number
    relatedVehicleId: number
    severity: number
    message: number
    isRead: number
    createdAt: number
    _all: number
  }


  export type AlertMinAggregateInputType = {
    id?: true
    type?: true
    relatedVehicleId?: true
    severity?: true
    message?: true
    isRead?: true
    createdAt?: true
  }

  export type AlertMaxAggregateInputType = {
    id?: true
    type?: true
    relatedVehicleId?: true
    severity?: true
    message?: true
    isRead?: true
    createdAt?: true
  }

  export type AlertCountAggregateInputType = {
    id?: true
    type?: true
    relatedVehicleId?: true
    severity?: true
    message?: true
    isRead?: true
    createdAt?: true
    _all?: true
  }

  export type AlertAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alert to aggregate.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Alerts
    **/
    _count?: true | AlertCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlertMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlertMaxAggregateInputType
  }

  export type GetAlertAggregateType<T extends AlertAggregateArgs> = {
        [P in keyof T & keyof AggregateAlert]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlert[P]>
      : GetScalarType<T[P], AggregateAlert[P]>
  }




  export type AlertGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithAggregationInput | AlertOrderByWithAggregationInput[]
    by: AlertScalarFieldEnum[] | AlertScalarFieldEnum
    having?: AlertScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlertCountAggregateInputType | true
    _min?: AlertMinAggregateInputType
    _max?: AlertMaxAggregateInputType
  }

  export type AlertGroupByOutputType = {
    id: string
    type: $Enums.AlertType
    relatedVehicleId: string
    severity: $Enums.AlertSeverity
    message: string
    isRead: boolean
    createdAt: Date
    _count: AlertCountAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  type GetAlertGroupByPayload<T extends AlertGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlertGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlertGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlertGroupByOutputType[P]>
            : GetScalarType<T[P], AlertGroupByOutputType[P]>
        }
      >
    >


  export type AlertSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    relatedVehicleId?: boolean
    severity?: boolean
    message?: boolean
    isRead?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    relatedVehicleId?: boolean
    severity?: boolean
    message?: boolean
    isRead?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    relatedVehicleId?: boolean
    severity?: boolean
    message?: boolean
    isRead?: boolean
    createdAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectScalar = {
    id?: boolean
    type?: boolean
    relatedVehicleId?: boolean
    severity?: boolean
    message?: boolean
    isRead?: boolean
    createdAt?: boolean
  }

  export type AlertOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "type" | "relatedVehicleId" | "severity" | "message" | "isRead" | "createdAt", ExtArgs["result"]["alert"]>
  export type AlertInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type AlertIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }
  export type AlertIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
  }

  export type $AlertPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Alert"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      type: $Enums.AlertType
      relatedVehicleId: string
      severity: $Enums.AlertSeverity
      message: string
      isRead: boolean
      createdAt: Date
    }, ExtArgs["result"]["alert"]>
    composites: {}
  }

  type AlertGetPayload<S extends boolean | null | undefined | AlertDefaultArgs> = $Result.GetResult<Prisma.$AlertPayload, S>

  type AlertCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AlertFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlertCountAggregateInputType | true
    }

  export interface AlertDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Alert'], meta: { name: 'Alert' } }
    /**
     * Find zero or one Alert that matches the filter.
     * @param {AlertFindUniqueArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AlertFindUniqueArgs>(args: SelectSubset<T, AlertFindUniqueArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Alert that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AlertFindUniqueOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AlertFindUniqueOrThrowArgs>(args: SelectSubset<T, AlertFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AlertFindFirstArgs>(args?: SelectSubset<T, AlertFindFirstArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AlertFindFirstOrThrowArgs>(args?: SelectSubset<T, AlertFindFirstOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Alerts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Alerts
     * const alerts = await prisma.alert.findMany()
     * 
     * // Get first 10 Alerts
     * const alerts = await prisma.alert.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const alertWithIdOnly = await prisma.alert.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AlertFindManyArgs>(args?: SelectSubset<T, AlertFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Alert.
     * @param {AlertCreateArgs} args - Arguments to create a Alert.
     * @example
     * // Create one Alert
     * const Alert = await prisma.alert.create({
     *   data: {
     *     // ... data to create a Alert
     *   }
     * })
     * 
     */
    create<T extends AlertCreateArgs>(args: SelectSubset<T, AlertCreateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Alerts.
     * @param {AlertCreateManyArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AlertCreateManyArgs>(args?: SelectSubset<T, AlertCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Alerts and returns the data saved in the database.
     * @param {AlertCreateManyAndReturnArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AlertCreateManyAndReturnArgs>(args?: SelectSubset<T, AlertCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Alert.
     * @param {AlertDeleteArgs} args - Arguments to delete one Alert.
     * @example
     * // Delete one Alert
     * const Alert = await prisma.alert.delete({
     *   where: {
     *     // ... filter to delete one Alert
     *   }
     * })
     * 
     */
    delete<T extends AlertDeleteArgs>(args: SelectSubset<T, AlertDeleteArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Alert.
     * @param {AlertUpdateArgs} args - Arguments to update one Alert.
     * @example
     * // Update one Alert
     * const alert = await prisma.alert.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AlertUpdateArgs>(args: SelectSubset<T, AlertUpdateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Alerts.
     * @param {AlertDeleteManyArgs} args - Arguments to filter Alerts to delete.
     * @example
     * // Delete a few Alerts
     * const { count } = await prisma.alert.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AlertDeleteManyArgs>(args?: SelectSubset<T, AlertDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AlertUpdateManyArgs>(args: SelectSubset<T, AlertUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts and returns the data updated in the database.
     * @param {AlertUpdateManyAndReturnArgs} args - Arguments to update many Alerts.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AlertUpdateManyAndReturnArgs>(args: SelectSubset<T, AlertUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Alert.
     * @param {AlertUpsertArgs} args - Arguments to update or create a Alert.
     * @example
     * // Update or create a Alert
     * const alert = await prisma.alert.upsert({
     *   create: {
     *     // ... data to create a Alert
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Alert we want to update
     *   }
     * })
     */
    upsert<T extends AlertUpsertArgs>(args: SelectSubset<T, AlertUpsertArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertCountArgs} args - Arguments to filter Alerts to count.
     * @example
     * // Count the number of Alerts
     * const count = await prisma.alert.count({
     *   where: {
     *     // ... the filter for the Alerts we want to count
     *   }
     * })
    **/
    count<T extends AlertCountArgs>(
      args?: Subset<T, AlertCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlertCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AlertAggregateArgs>(args: Subset<T, AlertAggregateArgs>): Prisma.PrismaPromise<GetAlertAggregateType<T>>

    /**
     * Group by Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AlertGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AlertGroupByArgs['orderBy'] }
        : { orderBy?: AlertGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AlertGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlertGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Alert model
   */
  readonly fields: AlertFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Alert.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AlertClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Alert model
   */
  interface AlertFieldRefs {
    readonly id: FieldRef<"Alert", 'String'>
    readonly type: FieldRef<"Alert", 'AlertType'>
    readonly relatedVehicleId: FieldRef<"Alert", 'String'>
    readonly severity: FieldRef<"Alert", 'AlertSeverity'>
    readonly message: FieldRef<"Alert", 'String'>
    readonly isRead: FieldRef<"Alert", 'Boolean'>
    readonly createdAt: FieldRef<"Alert", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Alert findUnique
   */
  export type AlertFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findUniqueOrThrow
   */
  export type AlertFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findFirst
   */
  export type AlertFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findFirstOrThrow
   */
  export type AlertFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findMany
   */
  export type AlertFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alerts to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert create
   */
  export type AlertCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to create a Alert.
     */
    data: XOR<AlertCreateInput, AlertUncheckedCreateInput>
  }

  /**
   * Alert createMany
   */
  export type AlertCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Alert createManyAndReturn
   */
  export type AlertCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert update
   */
  export type AlertUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to update a Alert.
     */
    data: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
    /**
     * Choose, which Alert to update.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert updateMany
   */
  export type AlertUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
  }

  /**
   * Alert updateManyAndReturn
   */
  export type AlertUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert upsert
   */
  export type AlertUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The filter to search for the Alert to update in case it exists.
     */
    where: AlertWhereUniqueInput
    /**
     * In case the Alert found by the `where` argument doesn't exist, create a new Alert with this data.
     */
    create: XOR<AlertCreateInput, AlertUncheckedCreateInput>
    /**
     * In case the Alert was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
  }

  /**
   * Alert delete
   */
  export type AlertDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter which Alert to delete.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert deleteMany
   */
  export type AlertDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alerts to delete
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to delete.
     */
    limit?: number
  }

  /**
   * Alert without action
   */
  export type AlertDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
  }


  /**
   * Model IssueReport
   */

  export type AggregateIssueReport = {
    _count: IssueReportCountAggregateOutputType | null
    _min: IssueReportMinAggregateOutputType | null
    _max: IssueReportMaxAggregateOutputType | null
  }

  export type IssueReportMinAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    reportedById: string | null
    description: string | null
    status: $Enums.IssueStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IssueReportMaxAggregateOutputType = {
    id: string | null
    vehicleId: string | null
    reportedById: string | null
    description: string | null
    status: $Enums.IssueStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IssueReportCountAggregateOutputType = {
    id: number
    vehicleId: number
    reportedById: number
    description: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type IssueReportMinAggregateInputType = {
    id?: true
    vehicleId?: true
    reportedById?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IssueReportMaxAggregateInputType = {
    id?: true
    vehicleId?: true
    reportedById?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IssueReportCountAggregateInputType = {
    id?: true
    vehicleId?: true
    reportedById?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type IssueReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IssueReport to aggregate.
     */
    where?: IssueReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IssueReports to fetch.
     */
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IssueReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IssueReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IssueReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IssueReports
    **/
    _count?: true | IssueReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IssueReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IssueReportMaxAggregateInputType
  }

  export type GetIssueReportAggregateType<T extends IssueReportAggregateArgs> = {
        [P in keyof T & keyof AggregateIssueReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIssueReport[P]>
      : GetScalarType<T[P], AggregateIssueReport[P]>
  }




  export type IssueReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IssueReportWhereInput
    orderBy?: IssueReportOrderByWithAggregationInput | IssueReportOrderByWithAggregationInput[]
    by: IssueReportScalarFieldEnum[] | IssueReportScalarFieldEnum
    having?: IssueReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IssueReportCountAggregateInputType | true
    _min?: IssueReportMinAggregateInputType
    _max?: IssueReportMaxAggregateInputType
  }

  export type IssueReportGroupByOutputType = {
    id: string
    vehicleId: string
    reportedById: string
    description: string
    status: $Enums.IssueStatus
    createdAt: Date
    updatedAt: Date
    _count: IssueReportCountAggregateOutputType | null
    _min: IssueReportMinAggregateOutputType | null
    _max: IssueReportMaxAggregateOutputType | null
  }

  type GetIssueReportGroupByPayload<T extends IssueReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IssueReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IssueReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IssueReportGroupByOutputType[P]>
            : GetScalarType<T[P], IssueReportGroupByOutputType[P]>
        }
      >
    >


  export type IssueReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    reportedById?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["issueReport"]>

  export type IssueReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    reportedById?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["issueReport"]>

  export type IssueReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vehicleId?: boolean
    reportedById?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["issueReport"]>

  export type IssueReportSelectScalar = {
    id?: boolean
    vehicleId?: boolean
    reportedById?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type IssueReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vehicleId" | "reportedById" | "description" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["issueReport"]>
  export type IssueReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type IssueReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type IssueReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehicle?: boolean | VehicleDefaultArgs<ExtArgs>
    reportedBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $IssueReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IssueReport"
    objects: {
      vehicle: Prisma.$VehiclePayload<ExtArgs>
      reportedBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vehicleId: string
      reportedById: string
      description: string
      status: $Enums.IssueStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["issueReport"]>
    composites: {}
  }

  type IssueReportGetPayload<S extends boolean | null | undefined | IssueReportDefaultArgs> = $Result.GetResult<Prisma.$IssueReportPayload, S>

  type IssueReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IssueReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IssueReportCountAggregateInputType | true
    }

  export interface IssueReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IssueReport'], meta: { name: 'IssueReport' } }
    /**
     * Find zero or one IssueReport that matches the filter.
     * @param {IssueReportFindUniqueArgs} args - Arguments to find a IssueReport
     * @example
     * // Get one IssueReport
     * const issueReport = await prisma.issueReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IssueReportFindUniqueArgs>(args: SelectSubset<T, IssueReportFindUniqueArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IssueReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IssueReportFindUniqueOrThrowArgs} args - Arguments to find a IssueReport
     * @example
     * // Get one IssueReport
     * const issueReport = await prisma.issueReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IssueReportFindUniqueOrThrowArgs>(args: SelectSubset<T, IssueReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IssueReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportFindFirstArgs} args - Arguments to find a IssueReport
     * @example
     * // Get one IssueReport
     * const issueReport = await prisma.issueReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IssueReportFindFirstArgs>(args?: SelectSubset<T, IssueReportFindFirstArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IssueReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportFindFirstOrThrowArgs} args - Arguments to find a IssueReport
     * @example
     * // Get one IssueReport
     * const issueReport = await prisma.issueReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IssueReportFindFirstOrThrowArgs>(args?: SelectSubset<T, IssueReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IssueReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IssueReports
     * const issueReports = await prisma.issueReport.findMany()
     * 
     * // Get first 10 IssueReports
     * const issueReports = await prisma.issueReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const issueReportWithIdOnly = await prisma.issueReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IssueReportFindManyArgs>(args?: SelectSubset<T, IssueReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IssueReport.
     * @param {IssueReportCreateArgs} args - Arguments to create a IssueReport.
     * @example
     * // Create one IssueReport
     * const IssueReport = await prisma.issueReport.create({
     *   data: {
     *     // ... data to create a IssueReport
     *   }
     * })
     * 
     */
    create<T extends IssueReportCreateArgs>(args: SelectSubset<T, IssueReportCreateArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IssueReports.
     * @param {IssueReportCreateManyArgs} args - Arguments to create many IssueReports.
     * @example
     * // Create many IssueReports
     * const issueReport = await prisma.issueReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IssueReportCreateManyArgs>(args?: SelectSubset<T, IssueReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IssueReports and returns the data saved in the database.
     * @param {IssueReportCreateManyAndReturnArgs} args - Arguments to create many IssueReports.
     * @example
     * // Create many IssueReports
     * const issueReport = await prisma.issueReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IssueReports and only return the `id`
     * const issueReportWithIdOnly = await prisma.issueReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IssueReportCreateManyAndReturnArgs>(args?: SelectSubset<T, IssueReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IssueReport.
     * @param {IssueReportDeleteArgs} args - Arguments to delete one IssueReport.
     * @example
     * // Delete one IssueReport
     * const IssueReport = await prisma.issueReport.delete({
     *   where: {
     *     // ... filter to delete one IssueReport
     *   }
     * })
     * 
     */
    delete<T extends IssueReportDeleteArgs>(args: SelectSubset<T, IssueReportDeleteArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IssueReport.
     * @param {IssueReportUpdateArgs} args - Arguments to update one IssueReport.
     * @example
     * // Update one IssueReport
     * const issueReport = await prisma.issueReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IssueReportUpdateArgs>(args: SelectSubset<T, IssueReportUpdateArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IssueReports.
     * @param {IssueReportDeleteManyArgs} args - Arguments to filter IssueReports to delete.
     * @example
     * // Delete a few IssueReports
     * const { count } = await prisma.issueReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IssueReportDeleteManyArgs>(args?: SelectSubset<T, IssueReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IssueReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IssueReports
     * const issueReport = await prisma.issueReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IssueReportUpdateManyArgs>(args: SelectSubset<T, IssueReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IssueReports and returns the data updated in the database.
     * @param {IssueReportUpdateManyAndReturnArgs} args - Arguments to update many IssueReports.
     * @example
     * // Update many IssueReports
     * const issueReport = await prisma.issueReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IssueReports and only return the `id`
     * const issueReportWithIdOnly = await prisma.issueReport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IssueReportUpdateManyAndReturnArgs>(args: SelectSubset<T, IssueReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IssueReport.
     * @param {IssueReportUpsertArgs} args - Arguments to update or create a IssueReport.
     * @example
     * // Update or create a IssueReport
     * const issueReport = await prisma.issueReport.upsert({
     *   create: {
     *     // ... data to create a IssueReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IssueReport we want to update
     *   }
     * })
     */
    upsert<T extends IssueReportUpsertArgs>(args: SelectSubset<T, IssueReportUpsertArgs<ExtArgs>>): Prisma__IssueReportClient<$Result.GetResult<Prisma.$IssueReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IssueReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportCountArgs} args - Arguments to filter IssueReports to count.
     * @example
     * // Count the number of IssueReports
     * const count = await prisma.issueReport.count({
     *   where: {
     *     // ... the filter for the IssueReports we want to count
     *   }
     * })
    **/
    count<T extends IssueReportCountArgs>(
      args?: Subset<T, IssueReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IssueReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IssueReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IssueReportAggregateArgs>(args: Subset<T, IssueReportAggregateArgs>): Prisma.PrismaPromise<GetIssueReportAggregateType<T>>

    /**
     * Group by IssueReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IssueReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IssueReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IssueReportGroupByArgs['orderBy'] }
        : { orderBy?: IssueReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IssueReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIssueReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IssueReport model
   */
  readonly fields: IssueReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IssueReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IssueReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehicle<T extends VehicleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehicleDefaultArgs<ExtArgs>>): Prisma__VehicleClient<$Result.GetResult<Prisma.$VehiclePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    reportedBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IssueReport model
   */
  interface IssueReportFieldRefs {
    readonly id: FieldRef<"IssueReport", 'String'>
    readonly vehicleId: FieldRef<"IssueReport", 'String'>
    readonly reportedById: FieldRef<"IssueReport", 'String'>
    readonly description: FieldRef<"IssueReport", 'String'>
    readonly status: FieldRef<"IssueReport", 'IssueStatus'>
    readonly createdAt: FieldRef<"IssueReport", 'DateTime'>
    readonly updatedAt: FieldRef<"IssueReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IssueReport findUnique
   */
  export type IssueReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter, which IssueReport to fetch.
     */
    where: IssueReportWhereUniqueInput
  }

  /**
   * IssueReport findUniqueOrThrow
   */
  export type IssueReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter, which IssueReport to fetch.
     */
    where: IssueReportWhereUniqueInput
  }

  /**
   * IssueReport findFirst
   */
  export type IssueReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter, which IssueReport to fetch.
     */
    where?: IssueReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IssueReports to fetch.
     */
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IssueReports.
     */
    cursor?: IssueReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IssueReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IssueReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IssueReports.
     */
    distinct?: IssueReportScalarFieldEnum | IssueReportScalarFieldEnum[]
  }

  /**
   * IssueReport findFirstOrThrow
   */
  export type IssueReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter, which IssueReport to fetch.
     */
    where?: IssueReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IssueReports to fetch.
     */
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IssueReports.
     */
    cursor?: IssueReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IssueReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IssueReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IssueReports.
     */
    distinct?: IssueReportScalarFieldEnum | IssueReportScalarFieldEnum[]
  }

  /**
   * IssueReport findMany
   */
  export type IssueReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter, which IssueReports to fetch.
     */
    where?: IssueReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IssueReports to fetch.
     */
    orderBy?: IssueReportOrderByWithRelationInput | IssueReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IssueReports.
     */
    cursor?: IssueReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IssueReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IssueReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IssueReports.
     */
    distinct?: IssueReportScalarFieldEnum | IssueReportScalarFieldEnum[]
  }

  /**
   * IssueReport create
   */
  export type IssueReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * The data needed to create a IssueReport.
     */
    data: XOR<IssueReportCreateInput, IssueReportUncheckedCreateInput>
  }

  /**
   * IssueReport createMany
   */
  export type IssueReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IssueReports.
     */
    data: IssueReportCreateManyInput | IssueReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * IssueReport createManyAndReturn
   */
  export type IssueReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * The data used to create many IssueReports.
     */
    data: IssueReportCreateManyInput | IssueReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * IssueReport update
   */
  export type IssueReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * The data needed to update a IssueReport.
     */
    data: XOR<IssueReportUpdateInput, IssueReportUncheckedUpdateInput>
    /**
     * Choose, which IssueReport to update.
     */
    where: IssueReportWhereUniqueInput
  }

  /**
   * IssueReport updateMany
   */
  export type IssueReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IssueReports.
     */
    data: XOR<IssueReportUpdateManyMutationInput, IssueReportUncheckedUpdateManyInput>
    /**
     * Filter which IssueReports to update
     */
    where?: IssueReportWhereInput
    /**
     * Limit how many IssueReports to update.
     */
    limit?: number
  }

  /**
   * IssueReport updateManyAndReturn
   */
  export type IssueReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * The data used to update IssueReports.
     */
    data: XOR<IssueReportUpdateManyMutationInput, IssueReportUncheckedUpdateManyInput>
    /**
     * Filter which IssueReports to update
     */
    where?: IssueReportWhereInput
    /**
     * Limit how many IssueReports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * IssueReport upsert
   */
  export type IssueReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * The filter to search for the IssueReport to update in case it exists.
     */
    where: IssueReportWhereUniqueInput
    /**
     * In case the IssueReport found by the `where` argument doesn't exist, create a new IssueReport with this data.
     */
    create: XOR<IssueReportCreateInput, IssueReportUncheckedCreateInput>
    /**
     * In case the IssueReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IssueReportUpdateInput, IssueReportUncheckedUpdateInput>
  }

  /**
   * IssueReport delete
   */
  export type IssueReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
    /**
     * Filter which IssueReport to delete.
     */
    where: IssueReportWhereUniqueInput
  }

  /**
   * IssueReport deleteMany
   */
  export type IssueReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IssueReports to delete
     */
    where?: IssueReportWhereInput
    /**
     * Limit how many IssueReports to delete.
     */
    limit?: number
  }

  /**
   * IssueReport without action
   */
  export type IssueReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IssueReport
     */
    select?: IssueReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IssueReport
     */
    omit?: IssueReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IssueReportInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    role: 'role',
    branch: 'branch',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VehicleScalarFieldEnum: {
    id: 'id',
    plateNumber: 'plateNumber',
    brand: 'brand',
    model: 'model',
    year: 'year',
    vehicleType: 'vehicleType',
    registeredDate: 'registeredDate',
    status: 'status',
    currentMileage: 'currentMileage',
    mileageSource: 'mileageSource',
    branch: 'branch',
    photoUrl: 'photoUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    driverId: 'driverId'
  };

  export type VehicleScalarFieldEnum = (typeof VehicleScalarFieldEnum)[keyof typeof VehicleScalarFieldEnum]


  export const VehicleDocumentScalarFieldEnum: {
    id: 'id',
    vehicleId: 'vehicleId',
    type: 'type',
    expiryDate: 'expiryDate',
    fileUrl: 'fileUrl',
    createdAt: 'createdAt'
  };

  export type VehicleDocumentScalarFieldEnum = (typeof VehicleDocumentScalarFieldEnum)[keyof typeof VehicleDocumentScalarFieldEnum]


  export const WorkOrderScalarFieldEnum: {
    id: 'id',
    vehicleId: 'vehicleId',
    type: 'type',
    status: 'status',
    description: 'description',
    garage: 'garage',
    cost: 'cost',
    mileageAtService: 'mileageAtService',
    partsReplaced: 'partsReplaced',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdById: 'createdById'
  };

  export type WorkOrderScalarFieldEnum = (typeof WorkOrderScalarFieldEnum)[keyof typeof WorkOrderScalarFieldEnum]


  export const MaintenanceScheduleScalarFieldEnum: {
    id: 'id',
    vehicleId: 'vehicleId',
    intervalType: 'intervalType',
    intervalValue: 'intervalValue',
    lastServiceMileage: 'lastServiceMileage',
    lastServiceDate: 'lastServiceDate',
    nextDueMileage: 'nextDueMileage',
    nextDueDate: 'nextDueDate',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MaintenanceScheduleScalarFieldEnum = (typeof MaintenanceScheduleScalarFieldEnum)[keyof typeof MaintenanceScheduleScalarFieldEnum]


  export const FuelRecordScalarFieldEnum: {
    id: 'id',
    vehicleId: 'vehicleId',
    date: 'date',
    liters: 'liters',
    amount: 'amount',
    mileageAtFill: 'mileageAtFill',
    station: 'station',
    source: 'source',
    createdAt: 'createdAt',
    createdById: 'createdById'
  };

  export type FuelRecordScalarFieldEnum = (typeof FuelRecordScalarFieldEnum)[keyof typeof FuelRecordScalarFieldEnum]


  export const AlertScalarFieldEnum: {
    id: 'id',
    type: 'type',
    relatedVehicleId: 'relatedVehicleId',
    severity: 'severity',
    message: 'message',
    isRead: 'isRead',
    createdAt: 'createdAt'
  };

  export type AlertScalarFieldEnum = (typeof AlertScalarFieldEnum)[keyof typeof AlertScalarFieldEnum]


  export const IssueReportScalarFieldEnum: {
    id: 'id',
    vehicleId: 'vehicleId',
    reportedById: 'reportedById',
    description: 'description',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type IssueReportScalarFieldEnum = (typeof IssueReportScalarFieldEnum)[keyof typeof IssueReportScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'VehicleStatus'
   */
  export type EnumVehicleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VehicleStatus'>
    


  /**
   * Reference to a field of type 'VehicleStatus[]'
   */
  export type ListEnumVehicleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VehicleStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'MileageSource'
   */
  export type EnumMileageSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MileageSource'>
    


  /**
   * Reference to a field of type 'MileageSource[]'
   */
  export type ListEnumMileageSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MileageSource[]'>
    


  /**
   * Reference to a field of type 'DocumentType'
   */
  export type EnumDocumentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DocumentType'>
    


  /**
   * Reference to a field of type 'DocumentType[]'
   */
  export type ListEnumDocumentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DocumentType[]'>
    


  /**
   * Reference to a field of type 'WorkOrderType'
   */
  export type EnumWorkOrderTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkOrderType'>
    


  /**
   * Reference to a field of type 'WorkOrderType[]'
   */
  export type ListEnumWorkOrderTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkOrderType[]'>
    


  /**
   * Reference to a field of type 'WorkOrderStatus'
   */
  export type EnumWorkOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkOrderStatus'>
    


  /**
   * Reference to a field of type 'WorkOrderStatus[]'
   */
  export type ListEnumWorkOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkOrderStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'IntervalType'
   */
  export type EnumIntervalTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IntervalType'>
    


  /**
   * Reference to a field of type 'IntervalType[]'
   */
  export type ListEnumIntervalTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IntervalType[]'>
    


  /**
   * Reference to a field of type 'FuelSource'
   */
  export type EnumFuelSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FuelSource'>
    


  /**
   * Reference to a field of type 'FuelSource[]'
   */
  export type ListEnumFuelSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FuelSource[]'>
    


  /**
   * Reference to a field of type 'AlertType'
   */
  export type EnumAlertTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlertType'>
    


  /**
   * Reference to a field of type 'AlertType[]'
   */
  export type ListEnumAlertTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlertType[]'>
    


  /**
   * Reference to a field of type 'AlertSeverity'
   */
  export type EnumAlertSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlertSeverity'>
    


  /**
   * Reference to a field of type 'AlertSeverity[]'
   */
  export type ListEnumAlertSeverityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlertSeverity[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'IssueStatus'
   */
  export type EnumIssueStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IssueStatus'>
    


  /**
   * Reference to a field of type 'IssueStatus[]'
   */
  export type ListEnumIssueStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IssueStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    branch?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    vehicles?: VehicleListRelationFilter
    workOrders?: WorkOrderListRelationFilter
    fuelRecords?: FuelRecordListRelationFilter
    issueReports?: IssueReportListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    branch?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    vehicles?: VehicleOrderByRelationAggregateInput
    workOrders?: WorkOrderOrderByRelationAggregateInput
    fuelRecords?: FuelRecordOrderByRelationAggregateInput
    issueReports?: IssueReportOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    branch?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    vehicles?: VehicleListRelationFilter
    workOrders?: WorkOrderListRelationFilter
    fuelRecords?: FuelRecordListRelationFilter
    issueReports?: IssueReportListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    branch?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    branch?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type VehicleWhereInput = {
    AND?: VehicleWhereInput | VehicleWhereInput[]
    OR?: VehicleWhereInput[]
    NOT?: VehicleWhereInput | VehicleWhereInput[]
    id?: StringFilter<"Vehicle"> | string
    plateNumber?: StringFilter<"Vehicle"> | string
    brand?: StringFilter<"Vehicle"> | string
    model?: StringFilter<"Vehicle"> | string
    year?: IntFilter<"Vehicle"> | number
    vehicleType?: StringFilter<"Vehicle"> | string
    registeredDate?: DateTimeFilter<"Vehicle"> | Date | string
    status?: EnumVehicleStatusFilter<"Vehicle"> | $Enums.VehicleStatus
    currentMileage?: FloatFilter<"Vehicle"> | number
    mileageSource?: EnumMileageSourceFilter<"Vehicle"> | $Enums.MileageSource
    branch?: StringNullableFilter<"Vehicle"> | string | null
    photoUrl?: StringNullableFilter<"Vehicle"> | string | null
    createdAt?: DateTimeFilter<"Vehicle"> | Date | string
    updatedAt?: DateTimeFilter<"Vehicle"> | Date | string
    driverId?: StringNullableFilter<"Vehicle"> | string | null
    driver?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    documents?: VehicleDocumentListRelationFilter
    workOrders?: WorkOrderListRelationFilter
    maintenanceSchedules?: MaintenanceScheduleListRelationFilter
    fuelRecords?: FuelRecordListRelationFilter
    alerts?: AlertListRelationFilter
    issueReports?: IssueReportListRelationFilter
  }

  export type VehicleOrderByWithRelationInput = {
    id?: SortOrder
    plateNumber?: SortOrder
    brand?: SortOrder
    model?: SortOrder
    year?: SortOrder
    vehicleType?: SortOrder
    registeredDate?: SortOrder
    status?: SortOrder
    currentMileage?: SortOrder
    mileageSource?: SortOrder
    branch?: SortOrderInput | SortOrder
    photoUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    driverId?: SortOrderInput | SortOrder
    driver?: UserOrderByWithRelationInput
    documents?: VehicleDocumentOrderByRelationAggregateInput
    workOrders?: WorkOrderOrderByRelationAggregateInput
    maintenanceSchedules?: MaintenanceScheduleOrderByRelationAggregateInput
    fuelRecords?: FuelRecordOrderByRelationAggregateInput
    alerts?: AlertOrderByRelationAggregateInput
    issueReports?: IssueReportOrderByRelationAggregateInput
  }

  export type VehicleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    plateNumber?: string
    AND?: VehicleWhereInput | VehicleWhereInput[]
    OR?: VehicleWhereInput[]
    NOT?: VehicleWhereInput | VehicleWhereInput[]
    brand?: StringFilter<"Vehicle"> | string
    model?: StringFilter<"Vehicle"> | string
    year?: IntFilter<"Vehicle"> | number
    vehicleType?: StringFilter<"Vehicle"> | string
    registeredDate?: DateTimeFilter<"Vehicle"> | Date | string
    status?: EnumVehicleStatusFilter<"Vehicle"> | $Enums.VehicleStatus
    currentMileage?: FloatFilter<"Vehicle"> | number
    mileageSource?: EnumMileageSourceFilter<"Vehicle"> | $Enums.MileageSource
    branch?: StringNullableFilter<"Vehicle"> | string | null
    photoUrl?: StringNullableFilter<"Vehicle"> | string | null
    createdAt?: DateTimeFilter<"Vehicle"> | Date | string
    updatedAt?: DateTimeFilter<"Vehicle"> | Date | string
    driverId?: StringNullableFilter<"Vehicle"> | string | null
    driver?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    documents?: VehicleDocumentListRelationFilter
    workOrders?: WorkOrderListRelationFilter
    maintenanceSchedules?: MaintenanceScheduleListRelationFilter
    fuelRecords?: FuelRecordListRelationFilter
    alerts?: AlertListRelationFilter
    issueReports?: IssueReportListRelationFilter
  }, "id" | "plateNumber">

  export type VehicleOrderByWithAggregationInput = {
    id?: SortOrder
    plateNumber?: SortOrder
    brand?: SortOrder
    model?: SortOrder
    year?: SortOrder
    vehicleType?: SortOrder
    registeredDate?: SortOrder
    status?: SortOrder
    currentMileage?: SortOrder
    mileageSource?: SortOrder
    branch?: SortOrderInput | SortOrder
    photoUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    driverId?: SortOrderInput | SortOrder
    _count?: VehicleCountOrderByAggregateInput
    _avg?: VehicleAvgOrderByAggregateInput
    _max?: VehicleMaxOrderByAggregateInput
    _min?: VehicleMinOrderByAggregateInput
    _sum?: VehicleSumOrderByAggregateInput
  }

  export type VehicleScalarWhereWithAggregatesInput = {
    AND?: VehicleScalarWhereWithAggregatesInput | VehicleScalarWhereWithAggregatesInput[]
    OR?: VehicleScalarWhereWithAggregatesInput[]
    NOT?: VehicleScalarWhereWithAggregatesInput | VehicleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Vehicle"> | string
    plateNumber?: StringWithAggregatesFilter<"Vehicle"> | string
    brand?: StringWithAggregatesFilter<"Vehicle"> | string
    model?: StringWithAggregatesFilter<"Vehicle"> | string
    year?: IntWithAggregatesFilter<"Vehicle"> | number
    vehicleType?: StringWithAggregatesFilter<"Vehicle"> | string
    registeredDate?: DateTimeWithAggregatesFilter<"Vehicle"> | Date | string
    status?: EnumVehicleStatusWithAggregatesFilter<"Vehicle"> | $Enums.VehicleStatus
    currentMileage?: FloatWithAggregatesFilter<"Vehicle"> | number
    mileageSource?: EnumMileageSourceWithAggregatesFilter<"Vehicle"> | $Enums.MileageSource
    branch?: StringNullableWithAggregatesFilter<"Vehicle"> | string | null
    photoUrl?: StringNullableWithAggregatesFilter<"Vehicle"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Vehicle"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Vehicle"> | Date | string
    driverId?: StringNullableWithAggregatesFilter<"Vehicle"> | string | null
  }

  export type VehicleDocumentWhereInput = {
    AND?: VehicleDocumentWhereInput | VehicleDocumentWhereInput[]
    OR?: VehicleDocumentWhereInput[]
    NOT?: VehicleDocumentWhereInput | VehicleDocumentWhereInput[]
    id?: StringFilter<"VehicleDocument"> | string
    vehicleId?: StringFilter<"VehicleDocument"> | string
    type?: EnumDocumentTypeFilter<"VehicleDocument"> | $Enums.DocumentType
    expiryDate?: DateTimeFilter<"VehicleDocument"> | Date | string
    fileUrl?: StringNullableFilter<"VehicleDocument"> | string | null
    createdAt?: DateTimeFilter<"VehicleDocument"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }

  export type VehicleDocumentOrderByWithRelationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    expiryDate?: SortOrder
    fileUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
  }

  export type VehicleDocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VehicleDocumentWhereInput | VehicleDocumentWhereInput[]
    OR?: VehicleDocumentWhereInput[]
    NOT?: VehicleDocumentWhereInput | VehicleDocumentWhereInput[]
    vehicleId?: StringFilter<"VehicleDocument"> | string
    type?: EnumDocumentTypeFilter<"VehicleDocument"> | $Enums.DocumentType
    expiryDate?: DateTimeFilter<"VehicleDocument"> | Date | string
    fileUrl?: StringNullableFilter<"VehicleDocument"> | string | null
    createdAt?: DateTimeFilter<"VehicleDocument"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }, "id">

  export type VehicleDocumentOrderByWithAggregationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    expiryDate?: SortOrder
    fileUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: VehicleDocumentCountOrderByAggregateInput
    _max?: VehicleDocumentMaxOrderByAggregateInput
    _min?: VehicleDocumentMinOrderByAggregateInput
  }

  export type VehicleDocumentScalarWhereWithAggregatesInput = {
    AND?: VehicleDocumentScalarWhereWithAggregatesInput | VehicleDocumentScalarWhereWithAggregatesInput[]
    OR?: VehicleDocumentScalarWhereWithAggregatesInput[]
    NOT?: VehicleDocumentScalarWhereWithAggregatesInput | VehicleDocumentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VehicleDocument"> | string
    vehicleId?: StringWithAggregatesFilter<"VehicleDocument"> | string
    type?: EnumDocumentTypeWithAggregatesFilter<"VehicleDocument"> | $Enums.DocumentType
    expiryDate?: DateTimeWithAggregatesFilter<"VehicleDocument"> | Date | string
    fileUrl?: StringNullableWithAggregatesFilter<"VehicleDocument"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"VehicleDocument"> | Date | string
  }

  export type WorkOrderWhereInput = {
    AND?: WorkOrderWhereInput | WorkOrderWhereInput[]
    OR?: WorkOrderWhereInput[]
    NOT?: WorkOrderWhereInput | WorkOrderWhereInput[]
    id?: StringFilter<"WorkOrder"> | string
    vehicleId?: StringFilter<"WorkOrder"> | string
    type?: EnumWorkOrderTypeFilter<"WorkOrder"> | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFilter<"WorkOrder"> | $Enums.WorkOrderStatus
    description?: StringFilter<"WorkOrder"> | string
    garage?: StringNullableFilter<"WorkOrder"> | string | null
    cost?: FloatNullableFilter<"WorkOrder"> | number | null
    mileageAtService?: FloatNullableFilter<"WorkOrder"> | number | null
    partsReplaced?: JsonNullableFilter<"WorkOrder">
    completedAt?: DateTimeNullableFilter<"WorkOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"WorkOrder"> | Date | string
    updatedAt?: DateTimeFilter<"WorkOrder"> | Date | string
    createdById?: StringFilter<"WorkOrder"> | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type WorkOrderOrderByWithRelationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    description?: SortOrder
    garage?: SortOrderInput | SortOrder
    cost?: SortOrderInput | SortOrder
    mileageAtService?: SortOrderInput | SortOrder
    partsReplaced?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
    createdBy?: UserOrderByWithRelationInput
  }

  export type WorkOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WorkOrderWhereInput | WorkOrderWhereInput[]
    OR?: WorkOrderWhereInput[]
    NOT?: WorkOrderWhereInput | WorkOrderWhereInput[]
    vehicleId?: StringFilter<"WorkOrder"> | string
    type?: EnumWorkOrderTypeFilter<"WorkOrder"> | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFilter<"WorkOrder"> | $Enums.WorkOrderStatus
    description?: StringFilter<"WorkOrder"> | string
    garage?: StringNullableFilter<"WorkOrder"> | string | null
    cost?: FloatNullableFilter<"WorkOrder"> | number | null
    mileageAtService?: FloatNullableFilter<"WorkOrder"> | number | null
    partsReplaced?: JsonNullableFilter<"WorkOrder">
    completedAt?: DateTimeNullableFilter<"WorkOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"WorkOrder"> | Date | string
    updatedAt?: DateTimeFilter<"WorkOrder"> | Date | string
    createdById?: StringFilter<"WorkOrder"> | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type WorkOrderOrderByWithAggregationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    description?: SortOrder
    garage?: SortOrderInput | SortOrder
    cost?: SortOrderInput | SortOrder
    mileageAtService?: SortOrderInput | SortOrder
    partsReplaced?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    _count?: WorkOrderCountOrderByAggregateInput
    _avg?: WorkOrderAvgOrderByAggregateInput
    _max?: WorkOrderMaxOrderByAggregateInput
    _min?: WorkOrderMinOrderByAggregateInput
    _sum?: WorkOrderSumOrderByAggregateInput
  }

  export type WorkOrderScalarWhereWithAggregatesInput = {
    AND?: WorkOrderScalarWhereWithAggregatesInput | WorkOrderScalarWhereWithAggregatesInput[]
    OR?: WorkOrderScalarWhereWithAggregatesInput[]
    NOT?: WorkOrderScalarWhereWithAggregatesInput | WorkOrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WorkOrder"> | string
    vehicleId?: StringWithAggregatesFilter<"WorkOrder"> | string
    type?: EnumWorkOrderTypeWithAggregatesFilter<"WorkOrder"> | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusWithAggregatesFilter<"WorkOrder"> | $Enums.WorkOrderStatus
    description?: StringWithAggregatesFilter<"WorkOrder"> | string
    garage?: StringNullableWithAggregatesFilter<"WorkOrder"> | string | null
    cost?: FloatNullableWithAggregatesFilter<"WorkOrder"> | number | null
    mileageAtService?: FloatNullableWithAggregatesFilter<"WorkOrder"> | number | null
    partsReplaced?: JsonNullableWithAggregatesFilter<"WorkOrder">
    completedAt?: DateTimeNullableWithAggregatesFilter<"WorkOrder"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WorkOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WorkOrder"> | Date | string
    createdById?: StringWithAggregatesFilter<"WorkOrder"> | string
  }

  export type MaintenanceScheduleWhereInput = {
    AND?: MaintenanceScheduleWhereInput | MaintenanceScheduleWhereInput[]
    OR?: MaintenanceScheduleWhereInput[]
    NOT?: MaintenanceScheduleWhereInput | MaintenanceScheduleWhereInput[]
    id?: StringFilter<"MaintenanceSchedule"> | string
    vehicleId?: StringFilter<"MaintenanceSchedule"> | string
    intervalType?: EnumIntervalTypeFilter<"MaintenanceSchedule"> | $Enums.IntervalType
    intervalValue?: FloatFilter<"MaintenanceSchedule"> | number
    lastServiceMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    lastServiceDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    nextDueMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    nextDueDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    createdAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }

  export type MaintenanceScheduleOrderByWithRelationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    intervalType?: SortOrder
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrderInput | SortOrder
    lastServiceDate?: SortOrderInput | SortOrder
    nextDueMileage?: SortOrderInput | SortOrder
    nextDueDate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
  }

  export type MaintenanceScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MaintenanceScheduleWhereInput | MaintenanceScheduleWhereInput[]
    OR?: MaintenanceScheduleWhereInput[]
    NOT?: MaintenanceScheduleWhereInput | MaintenanceScheduleWhereInput[]
    vehicleId?: StringFilter<"MaintenanceSchedule"> | string
    intervalType?: EnumIntervalTypeFilter<"MaintenanceSchedule"> | $Enums.IntervalType
    intervalValue?: FloatFilter<"MaintenanceSchedule"> | number
    lastServiceMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    lastServiceDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    nextDueMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    nextDueDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    createdAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }, "id">

  export type MaintenanceScheduleOrderByWithAggregationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    intervalType?: SortOrder
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrderInput | SortOrder
    lastServiceDate?: SortOrderInput | SortOrder
    nextDueMileage?: SortOrderInput | SortOrder
    nextDueDate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MaintenanceScheduleCountOrderByAggregateInput
    _avg?: MaintenanceScheduleAvgOrderByAggregateInput
    _max?: MaintenanceScheduleMaxOrderByAggregateInput
    _min?: MaintenanceScheduleMinOrderByAggregateInput
    _sum?: MaintenanceScheduleSumOrderByAggregateInput
  }

  export type MaintenanceScheduleScalarWhereWithAggregatesInput = {
    AND?: MaintenanceScheduleScalarWhereWithAggregatesInput | MaintenanceScheduleScalarWhereWithAggregatesInput[]
    OR?: MaintenanceScheduleScalarWhereWithAggregatesInput[]
    NOT?: MaintenanceScheduleScalarWhereWithAggregatesInput | MaintenanceScheduleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MaintenanceSchedule"> | string
    vehicleId?: StringWithAggregatesFilter<"MaintenanceSchedule"> | string
    intervalType?: EnumIntervalTypeWithAggregatesFilter<"MaintenanceSchedule"> | $Enums.IntervalType
    intervalValue?: FloatWithAggregatesFilter<"MaintenanceSchedule"> | number
    lastServiceMileage?: FloatNullableWithAggregatesFilter<"MaintenanceSchedule"> | number | null
    lastServiceDate?: DateTimeNullableWithAggregatesFilter<"MaintenanceSchedule"> | Date | string | null
    nextDueMileage?: FloatNullableWithAggregatesFilter<"MaintenanceSchedule"> | number | null
    nextDueDate?: DateTimeNullableWithAggregatesFilter<"MaintenanceSchedule"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MaintenanceSchedule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MaintenanceSchedule"> | Date | string
  }

  export type FuelRecordWhereInput = {
    AND?: FuelRecordWhereInput | FuelRecordWhereInput[]
    OR?: FuelRecordWhereInput[]
    NOT?: FuelRecordWhereInput | FuelRecordWhereInput[]
    id?: StringFilter<"FuelRecord"> | string
    vehicleId?: StringFilter<"FuelRecord"> | string
    date?: DateTimeFilter<"FuelRecord"> | Date | string
    liters?: FloatFilter<"FuelRecord"> | number
    amount?: FloatFilter<"FuelRecord"> | number
    mileageAtFill?: FloatFilter<"FuelRecord"> | number
    station?: StringNullableFilter<"FuelRecord"> | string | null
    source?: EnumFuelSourceFilter<"FuelRecord"> | $Enums.FuelSource
    createdAt?: DateTimeFilter<"FuelRecord"> | Date | string
    createdById?: StringFilter<"FuelRecord"> | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type FuelRecordOrderByWithRelationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    date?: SortOrder
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
    station?: SortOrderInput | SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    createdById?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
    createdBy?: UserOrderByWithRelationInput
  }

  export type FuelRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FuelRecordWhereInput | FuelRecordWhereInput[]
    OR?: FuelRecordWhereInput[]
    NOT?: FuelRecordWhereInput | FuelRecordWhereInput[]
    vehicleId?: StringFilter<"FuelRecord"> | string
    date?: DateTimeFilter<"FuelRecord"> | Date | string
    liters?: FloatFilter<"FuelRecord"> | number
    amount?: FloatFilter<"FuelRecord"> | number
    mileageAtFill?: FloatFilter<"FuelRecord"> | number
    station?: StringNullableFilter<"FuelRecord"> | string | null
    source?: EnumFuelSourceFilter<"FuelRecord"> | $Enums.FuelSource
    createdAt?: DateTimeFilter<"FuelRecord"> | Date | string
    createdById?: StringFilter<"FuelRecord"> | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type FuelRecordOrderByWithAggregationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    date?: SortOrder
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
    station?: SortOrderInput | SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    createdById?: SortOrder
    _count?: FuelRecordCountOrderByAggregateInput
    _avg?: FuelRecordAvgOrderByAggregateInput
    _max?: FuelRecordMaxOrderByAggregateInput
    _min?: FuelRecordMinOrderByAggregateInput
    _sum?: FuelRecordSumOrderByAggregateInput
  }

  export type FuelRecordScalarWhereWithAggregatesInput = {
    AND?: FuelRecordScalarWhereWithAggregatesInput | FuelRecordScalarWhereWithAggregatesInput[]
    OR?: FuelRecordScalarWhereWithAggregatesInput[]
    NOT?: FuelRecordScalarWhereWithAggregatesInput | FuelRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FuelRecord"> | string
    vehicleId?: StringWithAggregatesFilter<"FuelRecord"> | string
    date?: DateTimeWithAggregatesFilter<"FuelRecord"> | Date | string
    liters?: FloatWithAggregatesFilter<"FuelRecord"> | number
    amount?: FloatWithAggregatesFilter<"FuelRecord"> | number
    mileageAtFill?: FloatWithAggregatesFilter<"FuelRecord"> | number
    station?: StringNullableWithAggregatesFilter<"FuelRecord"> | string | null
    source?: EnumFuelSourceWithAggregatesFilter<"FuelRecord"> | $Enums.FuelSource
    createdAt?: DateTimeWithAggregatesFilter<"FuelRecord"> | Date | string
    createdById?: StringWithAggregatesFilter<"FuelRecord"> | string
  }

  export type AlertWhereInput = {
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    id?: StringFilter<"Alert"> | string
    type?: EnumAlertTypeFilter<"Alert"> | $Enums.AlertType
    relatedVehicleId?: StringFilter<"Alert"> | string
    severity?: EnumAlertSeverityFilter<"Alert"> | $Enums.AlertSeverity
    message?: StringFilter<"Alert"> | string
    isRead?: BoolFilter<"Alert"> | boolean
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }

  export type AlertOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    relatedVehicleId?: SortOrder
    severity?: SortOrder
    message?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
  }

  export type AlertWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    type?: EnumAlertTypeFilter<"Alert"> | $Enums.AlertType
    relatedVehicleId?: StringFilter<"Alert"> | string
    severity?: EnumAlertSeverityFilter<"Alert"> | $Enums.AlertSeverity
    message?: StringFilter<"Alert"> | string
    isRead?: BoolFilter<"Alert"> | boolean
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
  }, "id">

  export type AlertOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    relatedVehicleId?: SortOrder
    severity?: SortOrder
    message?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    _count?: AlertCountOrderByAggregateInput
    _max?: AlertMaxOrderByAggregateInput
    _min?: AlertMinOrderByAggregateInput
  }

  export type AlertScalarWhereWithAggregatesInput = {
    AND?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    OR?: AlertScalarWhereWithAggregatesInput[]
    NOT?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Alert"> | string
    type?: EnumAlertTypeWithAggregatesFilter<"Alert"> | $Enums.AlertType
    relatedVehicleId?: StringWithAggregatesFilter<"Alert"> | string
    severity?: EnumAlertSeverityWithAggregatesFilter<"Alert"> | $Enums.AlertSeverity
    message?: StringWithAggregatesFilter<"Alert"> | string
    isRead?: BoolWithAggregatesFilter<"Alert"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Alert"> | Date | string
  }

  export type IssueReportWhereInput = {
    AND?: IssueReportWhereInput | IssueReportWhereInput[]
    OR?: IssueReportWhereInput[]
    NOT?: IssueReportWhereInput | IssueReportWhereInput[]
    id?: StringFilter<"IssueReport"> | string
    vehicleId?: StringFilter<"IssueReport"> | string
    reportedById?: StringFilter<"IssueReport"> | string
    description?: StringFilter<"IssueReport"> | string
    status?: EnumIssueStatusFilter<"IssueReport"> | $Enums.IssueStatus
    createdAt?: DateTimeFilter<"IssueReport"> | Date | string
    updatedAt?: DateTimeFilter<"IssueReport"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    reportedBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type IssueReportOrderByWithRelationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    reportedById?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    vehicle?: VehicleOrderByWithRelationInput
    reportedBy?: UserOrderByWithRelationInput
  }

  export type IssueReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IssueReportWhereInput | IssueReportWhereInput[]
    OR?: IssueReportWhereInput[]
    NOT?: IssueReportWhereInput | IssueReportWhereInput[]
    vehicleId?: StringFilter<"IssueReport"> | string
    reportedById?: StringFilter<"IssueReport"> | string
    description?: StringFilter<"IssueReport"> | string
    status?: EnumIssueStatusFilter<"IssueReport"> | $Enums.IssueStatus
    createdAt?: DateTimeFilter<"IssueReport"> | Date | string
    updatedAt?: DateTimeFilter<"IssueReport"> | Date | string
    vehicle?: XOR<VehicleScalarRelationFilter, VehicleWhereInput>
    reportedBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type IssueReportOrderByWithAggregationInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    reportedById?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: IssueReportCountOrderByAggregateInput
    _max?: IssueReportMaxOrderByAggregateInput
    _min?: IssueReportMinOrderByAggregateInput
  }

  export type IssueReportScalarWhereWithAggregatesInput = {
    AND?: IssueReportScalarWhereWithAggregatesInput | IssueReportScalarWhereWithAggregatesInput[]
    OR?: IssueReportScalarWhereWithAggregatesInput[]
    NOT?: IssueReportScalarWhereWithAggregatesInput | IssueReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IssueReport"> | string
    vehicleId?: StringWithAggregatesFilter<"IssueReport"> | string
    reportedById?: StringWithAggregatesFilter<"IssueReport"> | string
    description?: StringWithAggregatesFilter<"IssueReport"> | string
    status?: EnumIssueStatusWithAggregatesFilter<"IssueReport"> | $Enums.IssueStatus
    createdAt?: DateTimeWithAggregatesFilter<"IssueReport"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"IssueReport"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportCreateNestedManyWithoutReportedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleUncheckedCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutReportedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUpdateManyWithoutReportedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUncheckedUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutReportedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleCreateInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleCreateManyInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
  }

  export type VehicleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VehicleDocumentCreateInput = {
    id?: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutDocumentsInput
  }

  export type VehicleDocumentUncheckedCreateInput = {
    id?: string
    vehicleId: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
  }

  export type VehicleDocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutDocumentsNestedInput
  }

  export type VehicleDocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleDocumentCreateManyInput = {
    id?: string
    vehicleId: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
  }

  export type VehicleDocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleDocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkOrderCreateInput = {
    id?: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutWorkOrdersInput
    createdBy: UserCreateNestedOneWithoutWorkOrdersInput
  }

  export type WorkOrderUncheckedCreateInput = {
    id?: string
    vehicleId: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type WorkOrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutWorkOrdersNestedInput
    createdBy?: UserUpdateOneRequiredWithoutWorkOrdersNestedInput
  }

  export type WorkOrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type WorkOrderCreateManyInput = {
    id?: string
    vehicleId: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type WorkOrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkOrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type MaintenanceScheduleCreateInput = {
    id?: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutMaintenanceSchedulesInput
  }

  export type MaintenanceScheduleUncheckedCreateInput = {
    id?: string
    vehicleId: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaintenanceScheduleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput
  }

  export type MaintenanceScheduleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceScheduleCreateManyInput = {
    id?: string
    vehicleId: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaintenanceScheduleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceScheduleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelRecordCreateInput = {
    id?: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutFuelRecordsInput
    createdBy: UserCreateNestedOneWithoutFuelRecordsInput
  }

  export type FuelRecordUncheckedCreateInput = {
    id?: string
    vehicleId: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    createdById: string
  }

  export type FuelRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput
    createdBy?: UserUpdateOneRequiredWithoutFuelRecordsNestedInput
  }

  export type FuelRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type FuelRecordCreateManyInput = {
    id?: string
    vehicleId: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    createdById: string
  }

  export type FuelRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type AlertCreateInput = {
    id?: string
    type: $Enums.AlertType
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateInput = {
    id?: string
    type: $Enums.AlertType
    relatedVehicleId: string
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type AlertUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    relatedVehicleId?: StringFieldUpdateOperationsInput | string
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateManyInput = {
    id?: string
    type: $Enums.AlertType
    relatedVehicleId: string
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type AlertUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    relatedVehicleId?: StringFieldUpdateOperationsInput | string
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportCreateInput = {
    id?: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutIssueReportsInput
    reportedBy: UserCreateNestedOneWithoutIssueReportsInput
  }

  export type IssueReportUncheckedCreateInput = {
    id?: string
    vehicleId: string
    reportedById: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IssueReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutIssueReportsNestedInput
    reportedBy?: UserUpdateOneRequiredWithoutIssueReportsNestedInput
  }

  export type IssueReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    reportedById?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportCreateManyInput = {
    id?: string
    vehicleId: string
    reportedById: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IssueReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    reportedById?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type VehicleListRelationFilter = {
    every?: VehicleWhereInput
    some?: VehicleWhereInput
    none?: VehicleWhereInput
  }

  export type WorkOrderListRelationFilter = {
    every?: WorkOrderWhereInput
    some?: WorkOrderWhereInput
    none?: WorkOrderWhereInput
  }

  export type FuelRecordListRelationFilter = {
    every?: FuelRecordWhereInput
    some?: FuelRecordWhereInput
    none?: FuelRecordWhereInput
  }

  export type IssueReportListRelationFilter = {
    every?: IssueReportWhereInput
    some?: IssueReportWhereInput
    none?: IssueReportWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type VehicleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WorkOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FuelRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IssueReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    branch?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    branch?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    branch?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumVehicleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VehicleStatus | EnumVehicleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVehicleStatusFilter<$PrismaModel> | $Enums.VehicleStatus
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EnumMileageSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.MileageSource | EnumMileageSourceFieldRefInput<$PrismaModel>
    in?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumMileageSourceFilter<$PrismaModel> | $Enums.MileageSource
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type VehicleDocumentListRelationFilter = {
    every?: VehicleDocumentWhereInput
    some?: VehicleDocumentWhereInput
    none?: VehicleDocumentWhereInput
  }

  export type MaintenanceScheduleListRelationFilter = {
    every?: MaintenanceScheduleWhereInput
    some?: MaintenanceScheduleWhereInput
    none?: MaintenanceScheduleWhereInput
  }

  export type AlertListRelationFilter = {
    every?: AlertWhereInput
    some?: AlertWhereInput
    none?: AlertWhereInput
  }

  export type VehicleDocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MaintenanceScheduleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AlertOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VehicleCountOrderByAggregateInput = {
    id?: SortOrder
    plateNumber?: SortOrder
    brand?: SortOrder
    model?: SortOrder
    year?: SortOrder
    vehicleType?: SortOrder
    registeredDate?: SortOrder
    status?: SortOrder
    currentMileage?: SortOrder
    mileageSource?: SortOrder
    branch?: SortOrder
    photoUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    driverId?: SortOrder
  }

  export type VehicleAvgOrderByAggregateInput = {
    year?: SortOrder
    currentMileage?: SortOrder
  }

  export type VehicleMaxOrderByAggregateInput = {
    id?: SortOrder
    plateNumber?: SortOrder
    brand?: SortOrder
    model?: SortOrder
    year?: SortOrder
    vehicleType?: SortOrder
    registeredDate?: SortOrder
    status?: SortOrder
    currentMileage?: SortOrder
    mileageSource?: SortOrder
    branch?: SortOrder
    photoUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    driverId?: SortOrder
  }

  export type VehicleMinOrderByAggregateInput = {
    id?: SortOrder
    plateNumber?: SortOrder
    brand?: SortOrder
    model?: SortOrder
    year?: SortOrder
    vehicleType?: SortOrder
    registeredDate?: SortOrder
    status?: SortOrder
    currentMileage?: SortOrder
    mileageSource?: SortOrder
    branch?: SortOrder
    photoUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    driverId?: SortOrder
  }

  export type VehicleSumOrderByAggregateInput = {
    year?: SortOrder
    currentMileage?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumVehicleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VehicleStatus | EnumVehicleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVehicleStatusWithAggregatesFilter<$PrismaModel> | $Enums.VehicleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVehicleStatusFilter<$PrismaModel>
    _max?: NestedEnumVehicleStatusFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type EnumMileageSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MileageSource | EnumMileageSourceFieldRefInput<$PrismaModel>
    in?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumMileageSourceWithAggregatesFilter<$PrismaModel> | $Enums.MileageSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMileageSourceFilter<$PrismaModel>
    _max?: NestedEnumMileageSourceFilter<$PrismaModel>
  }

  export type EnumDocumentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentType | EnumDocumentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentTypeFilter<$PrismaModel> | $Enums.DocumentType
  }

  export type VehicleScalarRelationFilter = {
    is?: VehicleWhereInput
    isNot?: VehicleWhereInput
  }

  export type VehicleDocumentCountOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    expiryDate?: SortOrder
    fileUrl?: SortOrder
    createdAt?: SortOrder
  }

  export type VehicleDocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    expiryDate?: SortOrder
    fileUrl?: SortOrder
    createdAt?: SortOrder
  }

  export type VehicleDocumentMinOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    expiryDate?: SortOrder
    fileUrl?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumDocumentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentType | EnumDocumentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentTypeWithAggregatesFilter<$PrismaModel> | $Enums.DocumentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDocumentTypeFilter<$PrismaModel>
    _max?: NestedEnumDocumentTypeFilter<$PrismaModel>
  }

  export type EnumWorkOrderTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderType | EnumWorkOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderTypeFilter<$PrismaModel> | $Enums.WorkOrderType
  }

  export type EnumWorkOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderStatus | EnumWorkOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderStatusFilter<$PrismaModel> | $Enums.WorkOrderStatus
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type WorkOrderCountOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    description?: SortOrder
    garage?: SortOrder
    cost?: SortOrder
    mileageAtService?: SortOrder
    partsReplaced?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type WorkOrderAvgOrderByAggregateInput = {
    cost?: SortOrder
    mileageAtService?: SortOrder
  }

  export type WorkOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    description?: SortOrder
    garage?: SortOrder
    cost?: SortOrder
    mileageAtService?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type WorkOrderMinOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    description?: SortOrder
    garage?: SortOrder
    cost?: SortOrder
    mileageAtService?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type WorkOrderSumOrderByAggregateInput = {
    cost?: SortOrder
    mileageAtService?: SortOrder
  }

  export type EnumWorkOrderTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderType | EnumWorkOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderTypeWithAggregatesFilter<$PrismaModel> | $Enums.WorkOrderType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkOrderTypeFilter<$PrismaModel>
    _max?: NestedEnumWorkOrderTypeFilter<$PrismaModel>
  }

  export type EnumWorkOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderStatus | EnumWorkOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.WorkOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumWorkOrderStatusFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumIntervalTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.IntervalType | EnumIntervalTypeFieldRefInput<$PrismaModel>
    in?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumIntervalTypeFilter<$PrismaModel> | $Enums.IntervalType
  }

  export type MaintenanceScheduleCountOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    intervalType?: SortOrder
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrder
    lastServiceDate?: SortOrder
    nextDueMileage?: SortOrder
    nextDueDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MaintenanceScheduleAvgOrderByAggregateInput = {
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrder
    nextDueMileage?: SortOrder
  }

  export type MaintenanceScheduleMaxOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    intervalType?: SortOrder
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrder
    lastServiceDate?: SortOrder
    nextDueMileage?: SortOrder
    nextDueDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MaintenanceScheduleMinOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    intervalType?: SortOrder
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrder
    lastServiceDate?: SortOrder
    nextDueMileage?: SortOrder
    nextDueDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MaintenanceScheduleSumOrderByAggregateInput = {
    intervalValue?: SortOrder
    lastServiceMileage?: SortOrder
    nextDueMileage?: SortOrder
  }

  export type EnumIntervalTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IntervalType | EnumIntervalTypeFieldRefInput<$PrismaModel>
    in?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumIntervalTypeWithAggregatesFilter<$PrismaModel> | $Enums.IntervalType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIntervalTypeFilter<$PrismaModel>
    _max?: NestedEnumIntervalTypeFilter<$PrismaModel>
  }

  export type EnumFuelSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.FuelSource | EnumFuelSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFuelSourceFilter<$PrismaModel> | $Enums.FuelSource
  }

  export type FuelRecordCountOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    date?: SortOrder
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
    station?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    createdById?: SortOrder
  }

  export type FuelRecordAvgOrderByAggregateInput = {
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
  }

  export type FuelRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    date?: SortOrder
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
    station?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    createdById?: SortOrder
  }

  export type FuelRecordMinOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    date?: SortOrder
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
    station?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    createdById?: SortOrder
  }

  export type FuelRecordSumOrderByAggregateInput = {
    liters?: SortOrder
    amount?: SortOrder
    mileageAtFill?: SortOrder
  }

  export type EnumFuelSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FuelSource | EnumFuelSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFuelSourceWithAggregatesFilter<$PrismaModel> | $Enums.FuelSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFuelSourceFilter<$PrismaModel>
    _max?: NestedEnumFuelSourceFilter<$PrismaModel>
  }

  export type EnumAlertTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertType | EnumAlertTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertTypeFilter<$PrismaModel> | $Enums.AlertType
  }

  export type EnumAlertSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertSeverity | EnumAlertSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertSeverityFilter<$PrismaModel> | $Enums.AlertSeverity
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type AlertCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    relatedVehicleId?: SortOrder
    severity?: SortOrder
    message?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
  }

  export type AlertMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    relatedVehicleId?: SortOrder
    severity?: SortOrder
    message?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
  }

  export type AlertMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    relatedVehicleId?: SortOrder
    severity?: SortOrder
    message?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumAlertTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertType | EnumAlertTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertTypeWithAggregatesFilter<$PrismaModel> | $Enums.AlertType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlertTypeFilter<$PrismaModel>
    _max?: NestedEnumAlertTypeFilter<$PrismaModel>
  }

  export type EnumAlertSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertSeverity | EnumAlertSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertSeverityWithAggregatesFilter<$PrismaModel> | $Enums.AlertSeverity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlertSeverityFilter<$PrismaModel>
    _max?: NestedEnumAlertSeverityFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumIssueStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueStatus | EnumIssueStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueStatusFilter<$PrismaModel> | $Enums.IssueStatus
  }

  export type IssueReportCountOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    reportedById?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IssueReportMaxOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    reportedById?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IssueReportMinOrderByAggregateInput = {
    id?: SortOrder
    vehicleId?: SortOrder
    reportedById?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumIssueStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueStatus | EnumIssueStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueStatusWithAggregatesFilter<$PrismaModel> | $Enums.IssueStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIssueStatusFilter<$PrismaModel>
    _max?: NestedEnumIssueStatusFilter<$PrismaModel>
  }

  export type VehicleCreateNestedManyWithoutDriverInput = {
    create?: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput> | VehicleCreateWithoutDriverInput[] | VehicleUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VehicleCreateOrConnectWithoutDriverInput | VehicleCreateOrConnectWithoutDriverInput[]
    createMany?: VehicleCreateManyDriverInputEnvelope
    connect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
  }

  export type WorkOrderCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput> | WorkOrderCreateWithoutCreatedByInput[] | WorkOrderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutCreatedByInput | WorkOrderCreateOrConnectWithoutCreatedByInput[]
    createMany?: WorkOrderCreateManyCreatedByInputEnvelope
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
  }

  export type FuelRecordCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput> | FuelRecordCreateWithoutCreatedByInput[] | FuelRecordUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutCreatedByInput | FuelRecordCreateOrConnectWithoutCreatedByInput[]
    createMany?: FuelRecordCreateManyCreatedByInputEnvelope
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
  }

  export type IssueReportCreateNestedManyWithoutReportedByInput = {
    create?: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput> | IssueReportCreateWithoutReportedByInput[] | IssueReportUncheckedCreateWithoutReportedByInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutReportedByInput | IssueReportCreateOrConnectWithoutReportedByInput[]
    createMany?: IssueReportCreateManyReportedByInputEnvelope
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
  }

  export type VehicleUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput> | VehicleCreateWithoutDriverInput[] | VehicleUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VehicleCreateOrConnectWithoutDriverInput | VehicleCreateOrConnectWithoutDriverInput[]
    createMany?: VehicleCreateManyDriverInputEnvelope
    connect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
  }

  export type WorkOrderUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput> | WorkOrderCreateWithoutCreatedByInput[] | WorkOrderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutCreatedByInput | WorkOrderCreateOrConnectWithoutCreatedByInput[]
    createMany?: WorkOrderCreateManyCreatedByInputEnvelope
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
  }

  export type FuelRecordUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput> | FuelRecordCreateWithoutCreatedByInput[] | FuelRecordUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutCreatedByInput | FuelRecordCreateOrConnectWithoutCreatedByInput[]
    createMany?: FuelRecordCreateManyCreatedByInputEnvelope
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
  }

  export type IssueReportUncheckedCreateNestedManyWithoutReportedByInput = {
    create?: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput> | IssueReportCreateWithoutReportedByInput[] | IssueReportUncheckedCreateWithoutReportedByInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutReportedByInput | IssueReportCreateOrConnectWithoutReportedByInput[]
    createMany?: IssueReportCreateManyReportedByInputEnvelope
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type VehicleUpdateManyWithoutDriverNestedInput = {
    create?: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput> | VehicleCreateWithoutDriverInput[] | VehicleUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VehicleCreateOrConnectWithoutDriverInput | VehicleCreateOrConnectWithoutDriverInput[]
    upsert?: VehicleUpsertWithWhereUniqueWithoutDriverInput | VehicleUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: VehicleCreateManyDriverInputEnvelope
    set?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    disconnect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    delete?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    connect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    update?: VehicleUpdateWithWhereUniqueWithoutDriverInput | VehicleUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: VehicleUpdateManyWithWhereWithoutDriverInput | VehicleUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: VehicleScalarWhereInput | VehicleScalarWhereInput[]
  }

  export type WorkOrderUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput> | WorkOrderCreateWithoutCreatedByInput[] | WorkOrderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutCreatedByInput | WorkOrderCreateOrConnectWithoutCreatedByInput[]
    upsert?: WorkOrderUpsertWithWhereUniqueWithoutCreatedByInput | WorkOrderUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: WorkOrderCreateManyCreatedByInputEnvelope
    set?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    disconnect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    delete?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    update?: WorkOrderUpdateWithWhereUniqueWithoutCreatedByInput | WorkOrderUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: WorkOrderUpdateManyWithWhereWithoutCreatedByInput | WorkOrderUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
  }

  export type FuelRecordUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput> | FuelRecordCreateWithoutCreatedByInput[] | FuelRecordUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutCreatedByInput | FuelRecordCreateOrConnectWithoutCreatedByInput[]
    upsert?: FuelRecordUpsertWithWhereUniqueWithoutCreatedByInput | FuelRecordUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: FuelRecordCreateManyCreatedByInputEnvelope
    set?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    disconnect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    delete?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    update?: FuelRecordUpdateWithWhereUniqueWithoutCreatedByInput | FuelRecordUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: FuelRecordUpdateManyWithWhereWithoutCreatedByInput | FuelRecordUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
  }

  export type IssueReportUpdateManyWithoutReportedByNestedInput = {
    create?: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput> | IssueReportCreateWithoutReportedByInput[] | IssueReportUncheckedCreateWithoutReportedByInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutReportedByInput | IssueReportCreateOrConnectWithoutReportedByInput[]
    upsert?: IssueReportUpsertWithWhereUniqueWithoutReportedByInput | IssueReportUpsertWithWhereUniqueWithoutReportedByInput[]
    createMany?: IssueReportCreateManyReportedByInputEnvelope
    set?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    disconnect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    delete?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    update?: IssueReportUpdateWithWhereUniqueWithoutReportedByInput | IssueReportUpdateWithWhereUniqueWithoutReportedByInput[]
    updateMany?: IssueReportUpdateManyWithWhereWithoutReportedByInput | IssueReportUpdateManyWithWhereWithoutReportedByInput[]
    deleteMany?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
  }

  export type VehicleUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput> | VehicleCreateWithoutDriverInput[] | VehicleUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VehicleCreateOrConnectWithoutDriverInput | VehicleCreateOrConnectWithoutDriverInput[]
    upsert?: VehicleUpsertWithWhereUniqueWithoutDriverInput | VehicleUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: VehicleCreateManyDriverInputEnvelope
    set?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    disconnect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    delete?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    connect?: VehicleWhereUniqueInput | VehicleWhereUniqueInput[]
    update?: VehicleUpdateWithWhereUniqueWithoutDriverInput | VehicleUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: VehicleUpdateManyWithWhereWithoutDriverInput | VehicleUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: VehicleScalarWhereInput | VehicleScalarWhereInput[]
  }

  export type WorkOrderUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput> | WorkOrderCreateWithoutCreatedByInput[] | WorkOrderUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutCreatedByInput | WorkOrderCreateOrConnectWithoutCreatedByInput[]
    upsert?: WorkOrderUpsertWithWhereUniqueWithoutCreatedByInput | WorkOrderUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: WorkOrderCreateManyCreatedByInputEnvelope
    set?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    disconnect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    delete?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    update?: WorkOrderUpdateWithWhereUniqueWithoutCreatedByInput | WorkOrderUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: WorkOrderUpdateManyWithWhereWithoutCreatedByInput | WorkOrderUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
  }

  export type FuelRecordUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput> | FuelRecordCreateWithoutCreatedByInput[] | FuelRecordUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutCreatedByInput | FuelRecordCreateOrConnectWithoutCreatedByInput[]
    upsert?: FuelRecordUpsertWithWhereUniqueWithoutCreatedByInput | FuelRecordUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: FuelRecordCreateManyCreatedByInputEnvelope
    set?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    disconnect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    delete?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    update?: FuelRecordUpdateWithWhereUniqueWithoutCreatedByInput | FuelRecordUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: FuelRecordUpdateManyWithWhereWithoutCreatedByInput | FuelRecordUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
  }

  export type IssueReportUncheckedUpdateManyWithoutReportedByNestedInput = {
    create?: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput> | IssueReportCreateWithoutReportedByInput[] | IssueReportUncheckedCreateWithoutReportedByInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutReportedByInput | IssueReportCreateOrConnectWithoutReportedByInput[]
    upsert?: IssueReportUpsertWithWhereUniqueWithoutReportedByInput | IssueReportUpsertWithWhereUniqueWithoutReportedByInput[]
    createMany?: IssueReportCreateManyReportedByInputEnvelope
    set?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    disconnect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    delete?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    update?: IssueReportUpdateWithWhereUniqueWithoutReportedByInput | IssueReportUpdateWithWhereUniqueWithoutReportedByInput[]
    updateMany?: IssueReportUpdateManyWithWhereWithoutReportedByInput | IssueReportUpdateManyWithWhereWithoutReportedByInput[]
    deleteMany?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutVehiclesInput = {
    create?: XOR<UserCreateWithoutVehiclesInput, UserUncheckedCreateWithoutVehiclesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVehiclesInput
    connect?: UserWhereUniqueInput
  }

  export type VehicleDocumentCreateNestedManyWithoutVehicleInput = {
    create?: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput> | VehicleDocumentCreateWithoutVehicleInput[] | VehicleDocumentUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: VehicleDocumentCreateOrConnectWithoutVehicleInput | VehicleDocumentCreateOrConnectWithoutVehicleInput[]
    createMany?: VehicleDocumentCreateManyVehicleInputEnvelope
    connect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
  }

  export type WorkOrderCreateNestedManyWithoutVehicleInput = {
    create?: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput> | WorkOrderCreateWithoutVehicleInput[] | WorkOrderUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutVehicleInput | WorkOrderCreateOrConnectWithoutVehicleInput[]
    createMany?: WorkOrderCreateManyVehicleInputEnvelope
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
  }

  export type MaintenanceScheduleCreateNestedManyWithoutVehicleInput = {
    create?: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | MaintenanceScheduleCreateWithoutVehicleInput[] | MaintenanceScheduleUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: MaintenanceScheduleCreateOrConnectWithoutVehicleInput | MaintenanceScheduleCreateOrConnectWithoutVehicleInput[]
    createMany?: MaintenanceScheduleCreateManyVehicleInputEnvelope
    connect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
  }

  export type FuelRecordCreateNestedManyWithoutVehicleInput = {
    create?: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput> | FuelRecordCreateWithoutVehicleInput[] | FuelRecordUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutVehicleInput | FuelRecordCreateOrConnectWithoutVehicleInput[]
    createMany?: FuelRecordCreateManyVehicleInputEnvelope
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
  }

  export type AlertCreateNestedManyWithoutVehicleInput = {
    create?: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput> | AlertCreateWithoutVehicleInput[] | AlertUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutVehicleInput | AlertCreateOrConnectWithoutVehicleInput[]
    createMany?: AlertCreateManyVehicleInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type IssueReportCreateNestedManyWithoutVehicleInput = {
    create?: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput> | IssueReportCreateWithoutVehicleInput[] | IssueReportUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutVehicleInput | IssueReportCreateOrConnectWithoutVehicleInput[]
    createMany?: IssueReportCreateManyVehicleInputEnvelope
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
  }

  export type VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput> | VehicleDocumentCreateWithoutVehicleInput[] | VehicleDocumentUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: VehicleDocumentCreateOrConnectWithoutVehicleInput | VehicleDocumentCreateOrConnectWithoutVehicleInput[]
    createMany?: VehicleDocumentCreateManyVehicleInputEnvelope
    connect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
  }

  export type WorkOrderUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput> | WorkOrderCreateWithoutVehicleInput[] | WorkOrderUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutVehicleInput | WorkOrderCreateOrConnectWithoutVehicleInput[]
    createMany?: WorkOrderCreateManyVehicleInputEnvelope
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
  }

  export type MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | MaintenanceScheduleCreateWithoutVehicleInput[] | MaintenanceScheduleUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: MaintenanceScheduleCreateOrConnectWithoutVehicleInput | MaintenanceScheduleCreateOrConnectWithoutVehicleInput[]
    createMany?: MaintenanceScheduleCreateManyVehicleInputEnvelope
    connect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
  }

  export type FuelRecordUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput> | FuelRecordCreateWithoutVehicleInput[] | FuelRecordUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutVehicleInput | FuelRecordCreateOrConnectWithoutVehicleInput[]
    createMany?: FuelRecordCreateManyVehicleInputEnvelope
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
  }

  export type AlertUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput> | AlertCreateWithoutVehicleInput[] | AlertUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutVehicleInput | AlertCreateOrConnectWithoutVehicleInput[]
    createMany?: AlertCreateManyVehicleInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type IssueReportUncheckedCreateNestedManyWithoutVehicleInput = {
    create?: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput> | IssueReportCreateWithoutVehicleInput[] | IssueReportUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutVehicleInput | IssueReportCreateOrConnectWithoutVehicleInput[]
    createMany?: IssueReportCreateManyVehicleInputEnvelope
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumVehicleStatusFieldUpdateOperationsInput = {
    set?: $Enums.VehicleStatus
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumMileageSourceFieldUpdateOperationsInput = {
    set?: $Enums.MileageSource
  }

  export type UserUpdateOneWithoutVehiclesNestedInput = {
    create?: XOR<UserCreateWithoutVehiclesInput, UserUncheckedCreateWithoutVehiclesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVehiclesInput
    upsert?: UserUpsertWithoutVehiclesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutVehiclesInput, UserUpdateWithoutVehiclesInput>, UserUncheckedUpdateWithoutVehiclesInput>
  }

  export type VehicleDocumentUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput> | VehicleDocumentCreateWithoutVehicleInput[] | VehicleDocumentUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: VehicleDocumentCreateOrConnectWithoutVehicleInput | VehicleDocumentCreateOrConnectWithoutVehicleInput[]
    upsert?: VehicleDocumentUpsertWithWhereUniqueWithoutVehicleInput | VehicleDocumentUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: VehicleDocumentCreateManyVehicleInputEnvelope
    set?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    disconnect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    delete?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    connect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    update?: VehicleDocumentUpdateWithWhereUniqueWithoutVehicleInput | VehicleDocumentUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: VehicleDocumentUpdateManyWithWhereWithoutVehicleInput | VehicleDocumentUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: VehicleDocumentScalarWhereInput | VehicleDocumentScalarWhereInput[]
  }

  export type WorkOrderUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput> | WorkOrderCreateWithoutVehicleInput[] | WorkOrderUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutVehicleInput | WorkOrderCreateOrConnectWithoutVehicleInput[]
    upsert?: WorkOrderUpsertWithWhereUniqueWithoutVehicleInput | WorkOrderUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: WorkOrderCreateManyVehicleInputEnvelope
    set?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    disconnect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    delete?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    update?: WorkOrderUpdateWithWhereUniqueWithoutVehicleInput | WorkOrderUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: WorkOrderUpdateManyWithWhereWithoutVehicleInput | WorkOrderUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
  }

  export type MaintenanceScheduleUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | MaintenanceScheduleCreateWithoutVehicleInput[] | MaintenanceScheduleUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: MaintenanceScheduleCreateOrConnectWithoutVehicleInput | MaintenanceScheduleCreateOrConnectWithoutVehicleInput[]
    upsert?: MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput | MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: MaintenanceScheduleCreateManyVehicleInputEnvelope
    set?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    disconnect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    delete?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    connect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    update?: MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput | MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput | MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: MaintenanceScheduleScalarWhereInput | MaintenanceScheduleScalarWhereInput[]
  }

  export type FuelRecordUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput> | FuelRecordCreateWithoutVehicleInput[] | FuelRecordUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutVehicleInput | FuelRecordCreateOrConnectWithoutVehicleInput[]
    upsert?: FuelRecordUpsertWithWhereUniqueWithoutVehicleInput | FuelRecordUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: FuelRecordCreateManyVehicleInputEnvelope
    set?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    disconnect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    delete?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    update?: FuelRecordUpdateWithWhereUniqueWithoutVehicleInput | FuelRecordUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: FuelRecordUpdateManyWithWhereWithoutVehicleInput | FuelRecordUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
  }

  export type AlertUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput> | AlertCreateWithoutVehicleInput[] | AlertUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutVehicleInput | AlertCreateOrConnectWithoutVehicleInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutVehicleInput | AlertUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: AlertCreateManyVehicleInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutVehicleInput | AlertUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutVehicleInput | AlertUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type IssueReportUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput> | IssueReportCreateWithoutVehicleInput[] | IssueReportUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutVehicleInput | IssueReportCreateOrConnectWithoutVehicleInput[]
    upsert?: IssueReportUpsertWithWhereUniqueWithoutVehicleInput | IssueReportUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: IssueReportCreateManyVehicleInputEnvelope
    set?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    disconnect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    delete?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    update?: IssueReportUpdateWithWhereUniqueWithoutVehicleInput | IssueReportUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: IssueReportUpdateManyWithWhereWithoutVehicleInput | IssueReportUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
  }

  export type VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput> | VehicleDocumentCreateWithoutVehicleInput[] | VehicleDocumentUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: VehicleDocumentCreateOrConnectWithoutVehicleInput | VehicleDocumentCreateOrConnectWithoutVehicleInput[]
    upsert?: VehicleDocumentUpsertWithWhereUniqueWithoutVehicleInput | VehicleDocumentUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: VehicleDocumentCreateManyVehicleInputEnvelope
    set?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    disconnect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    delete?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    connect?: VehicleDocumentWhereUniqueInput | VehicleDocumentWhereUniqueInput[]
    update?: VehicleDocumentUpdateWithWhereUniqueWithoutVehicleInput | VehicleDocumentUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: VehicleDocumentUpdateManyWithWhereWithoutVehicleInput | VehicleDocumentUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: VehicleDocumentScalarWhereInput | VehicleDocumentScalarWhereInput[]
  }

  export type WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput> | WorkOrderCreateWithoutVehicleInput[] | WorkOrderUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: WorkOrderCreateOrConnectWithoutVehicleInput | WorkOrderCreateOrConnectWithoutVehicleInput[]
    upsert?: WorkOrderUpsertWithWhereUniqueWithoutVehicleInput | WorkOrderUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: WorkOrderCreateManyVehicleInputEnvelope
    set?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    disconnect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    delete?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    connect?: WorkOrderWhereUniqueInput | WorkOrderWhereUniqueInput[]
    update?: WorkOrderUpdateWithWhereUniqueWithoutVehicleInput | WorkOrderUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: WorkOrderUpdateManyWithWhereWithoutVehicleInput | WorkOrderUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
  }

  export type MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput> | MaintenanceScheduleCreateWithoutVehicleInput[] | MaintenanceScheduleUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: MaintenanceScheduleCreateOrConnectWithoutVehicleInput | MaintenanceScheduleCreateOrConnectWithoutVehicleInput[]
    upsert?: MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput | MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: MaintenanceScheduleCreateManyVehicleInputEnvelope
    set?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    disconnect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    delete?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    connect?: MaintenanceScheduleWhereUniqueInput | MaintenanceScheduleWhereUniqueInput[]
    update?: MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput | MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput | MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: MaintenanceScheduleScalarWhereInput | MaintenanceScheduleScalarWhereInput[]
  }

  export type FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput> | FuelRecordCreateWithoutVehicleInput[] | FuelRecordUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: FuelRecordCreateOrConnectWithoutVehicleInput | FuelRecordCreateOrConnectWithoutVehicleInput[]
    upsert?: FuelRecordUpsertWithWhereUniqueWithoutVehicleInput | FuelRecordUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: FuelRecordCreateManyVehicleInputEnvelope
    set?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    disconnect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    delete?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    connect?: FuelRecordWhereUniqueInput | FuelRecordWhereUniqueInput[]
    update?: FuelRecordUpdateWithWhereUniqueWithoutVehicleInput | FuelRecordUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: FuelRecordUpdateManyWithWhereWithoutVehicleInput | FuelRecordUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
  }

  export type AlertUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput> | AlertCreateWithoutVehicleInput[] | AlertUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutVehicleInput | AlertCreateOrConnectWithoutVehicleInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutVehicleInput | AlertUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: AlertCreateManyVehicleInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutVehicleInput | AlertUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutVehicleInput | AlertUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type IssueReportUncheckedUpdateManyWithoutVehicleNestedInput = {
    create?: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput> | IssueReportCreateWithoutVehicleInput[] | IssueReportUncheckedCreateWithoutVehicleInput[]
    connectOrCreate?: IssueReportCreateOrConnectWithoutVehicleInput | IssueReportCreateOrConnectWithoutVehicleInput[]
    upsert?: IssueReportUpsertWithWhereUniqueWithoutVehicleInput | IssueReportUpsertWithWhereUniqueWithoutVehicleInput[]
    createMany?: IssueReportCreateManyVehicleInputEnvelope
    set?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    disconnect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    delete?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    connect?: IssueReportWhereUniqueInput | IssueReportWhereUniqueInput[]
    update?: IssueReportUpdateWithWhereUniqueWithoutVehicleInput | IssueReportUpdateWithWhereUniqueWithoutVehicleInput[]
    updateMany?: IssueReportUpdateManyWithWhereWithoutVehicleInput | IssueReportUpdateManyWithWhereWithoutVehicleInput[]
    deleteMany?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
  }

  export type VehicleCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<VehicleCreateWithoutDocumentsInput, VehicleUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutDocumentsInput
    connect?: VehicleWhereUniqueInput
  }

  export type EnumDocumentTypeFieldUpdateOperationsInput = {
    set?: $Enums.DocumentType
  }

  export type VehicleUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<VehicleCreateWithoutDocumentsInput, VehicleUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutDocumentsInput
    upsert?: VehicleUpsertWithoutDocumentsInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutDocumentsInput, VehicleUpdateWithoutDocumentsInput>, VehicleUncheckedUpdateWithoutDocumentsInput>
  }

  export type VehicleCreateNestedOneWithoutWorkOrdersInput = {
    create?: XOR<VehicleCreateWithoutWorkOrdersInput, VehicleUncheckedCreateWithoutWorkOrdersInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutWorkOrdersInput
    connect?: VehicleWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutWorkOrdersInput = {
    create?: XOR<UserCreateWithoutWorkOrdersInput, UserUncheckedCreateWithoutWorkOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutWorkOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type EnumWorkOrderTypeFieldUpdateOperationsInput = {
    set?: $Enums.WorkOrderType
  }

  export type EnumWorkOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.WorkOrderStatus
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type VehicleUpdateOneRequiredWithoutWorkOrdersNestedInput = {
    create?: XOR<VehicleCreateWithoutWorkOrdersInput, VehicleUncheckedCreateWithoutWorkOrdersInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutWorkOrdersInput
    upsert?: VehicleUpsertWithoutWorkOrdersInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutWorkOrdersInput, VehicleUpdateWithoutWorkOrdersInput>, VehicleUncheckedUpdateWithoutWorkOrdersInput>
  }

  export type UserUpdateOneRequiredWithoutWorkOrdersNestedInput = {
    create?: XOR<UserCreateWithoutWorkOrdersInput, UserUncheckedCreateWithoutWorkOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutWorkOrdersInput
    upsert?: UserUpsertWithoutWorkOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutWorkOrdersInput, UserUpdateWithoutWorkOrdersInput>, UserUncheckedUpdateWithoutWorkOrdersInput>
  }

  export type VehicleCreateNestedOneWithoutMaintenanceSchedulesInput = {
    create?: XOR<VehicleCreateWithoutMaintenanceSchedulesInput, VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutMaintenanceSchedulesInput
    connect?: VehicleWhereUniqueInput
  }

  export type EnumIntervalTypeFieldUpdateOperationsInput = {
    set?: $Enums.IntervalType
  }

  export type VehicleUpdateOneRequiredWithoutMaintenanceSchedulesNestedInput = {
    create?: XOR<VehicleCreateWithoutMaintenanceSchedulesInput, VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutMaintenanceSchedulesInput
    upsert?: VehicleUpsertWithoutMaintenanceSchedulesInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutMaintenanceSchedulesInput, VehicleUpdateWithoutMaintenanceSchedulesInput>, VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>
  }

  export type VehicleCreateNestedOneWithoutFuelRecordsInput = {
    create?: XOR<VehicleCreateWithoutFuelRecordsInput, VehicleUncheckedCreateWithoutFuelRecordsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutFuelRecordsInput
    connect?: VehicleWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutFuelRecordsInput = {
    create?: XOR<UserCreateWithoutFuelRecordsInput, UserUncheckedCreateWithoutFuelRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFuelRecordsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumFuelSourceFieldUpdateOperationsInput = {
    set?: $Enums.FuelSource
  }

  export type VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput = {
    create?: XOR<VehicleCreateWithoutFuelRecordsInput, VehicleUncheckedCreateWithoutFuelRecordsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutFuelRecordsInput
    upsert?: VehicleUpsertWithoutFuelRecordsInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutFuelRecordsInput, VehicleUpdateWithoutFuelRecordsInput>, VehicleUncheckedUpdateWithoutFuelRecordsInput>
  }

  export type UserUpdateOneRequiredWithoutFuelRecordsNestedInput = {
    create?: XOR<UserCreateWithoutFuelRecordsInput, UserUncheckedCreateWithoutFuelRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutFuelRecordsInput
    upsert?: UserUpsertWithoutFuelRecordsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutFuelRecordsInput, UserUpdateWithoutFuelRecordsInput>, UserUncheckedUpdateWithoutFuelRecordsInput>
  }

  export type VehicleCreateNestedOneWithoutAlertsInput = {
    create?: XOR<VehicleCreateWithoutAlertsInput, VehicleUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutAlertsInput
    connect?: VehicleWhereUniqueInput
  }

  export type EnumAlertTypeFieldUpdateOperationsInput = {
    set?: $Enums.AlertType
  }

  export type EnumAlertSeverityFieldUpdateOperationsInput = {
    set?: $Enums.AlertSeverity
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type VehicleUpdateOneRequiredWithoutAlertsNestedInput = {
    create?: XOR<VehicleCreateWithoutAlertsInput, VehicleUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutAlertsInput
    upsert?: VehicleUpsertWithoutAlertsInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutAlertsInput, VehicleUpdateWithoutAlertsInput>, VehicleUncheckedUpdateWithoutAlertsInput>
  }

  export type VehicleCreateNestedOneWithoutIssueReportsInput = {
    create?: XOR<VehicleCreateWithoutIssueReportsInput, VehicleUncheckedCreateWithoutIssueReportsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutIssueReportsInput
    connect?: VehicleWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutIssueReportsInput = {
    create?: XOR<UserCreateWithoutIssueReportsInput, UserUncheckedCreateWithoutIssueReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutIssueReportsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumIssueStatusFieldUpdateOperationsInput = {
    set?: $Enums.IssueStatus
  }

  export type VehicleUpdateOneRequiredWithoutIssueReportsNestedInput = {
    create?: XOR<VehicleCreateWithoutIssueReportsInput, VehicleUncheckedCreateWithoutIssueReportsInput>
    connectOrCreate?: VehicleCreateOrConnectWithoutIssueReportsInput
    upsert?: VehicleUpsertWithoutIssueReportsInput
    connect?: VehicleWhereUniqueInput
    update?: XOR<XOR<VehicleUpdateToOneWithWhereWithoutIssueReportsInput, VehicleUpdateWithoutIssueReportsInput>, VehicleUncheckedUpdateWithoutIssueReportsInput>
  }

  export type UserUpdateOneRequiredWithoutIssueReportsNestedInput = {
    create?: XOR<UserCreateWithoutIssueReportsInput, UserUncheckedCreateWithoutIssueReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutIssueReportsInput
    upsert?: UserUpsertWithoutIssueReportsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutIssueReportsInput, UserUpdateWithoutIssueReportsInput>, UserUncheckedUpdateWithoutIssueReportsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumVehicleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VehicleStatus | EnumVehicleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVehicleStatusFilter<$PrismaModel> | $Enums.VehicleStatus
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumMileageSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.MileageSource | EnumMileageSourceFieldRefInput<$PrismaModel>
    in?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumMileageSourceFilter<$PrismaModel> | $Enums.MileageSource
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedEnumVehicleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VehicleStatus | EnumVehicleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VehicleStatus[] | ListEnumVehicleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVehicleStatusWithAggregatesFilter<$PrismaModel> | $Enums.VehicleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVehicleStatusFilter<$PrismaModel>
    _max?: NestedEnumVehicleStatusFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumMileageSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MileageSource | EnumMileageSourceFieldRefInput<$PrismaModel>
    in?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.MileageSource[] | ListEnumMileageSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumMileageSourceWithAggregatesFilter<$PrismaModel> | $Enums.MileageSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMileageSourceFilter<$PrismaModel>
    _max?: NestedEnumMileageSourceFilter<$PrismaModel>
  }

  export type NestedEnumDocumentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentType | EnumDocumentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentTypeFilter<$PrismaModel> | $Enums.DocumentType
  }

  export type NestedEnumDocumentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DocumentType | EnumDocumentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DocumentType[] | ListEnumDocumentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDocumentTypeWithAggregatesFilter<$PrismaModel> | $Enums.DocumentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDocumentTypeFilter<$PrismaModel>
    _max?: NestedEnumDocumentTypeFilter<$PrismaModel>
  }

  export type NestedEnumWorkOrderTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderType | EnumWorkOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderTypeFilter<$PrismaModel> | $Enums.WorkOrderType
  }

  export type NestedEnumWorkOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderStatus | EnumWorkOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderStatusFilter<$PrismaModel> | $Enums.WorkOrderStatus
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumWorkOrderTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderType | EnumWorkOrderTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderType[] | ListEnumWorkOrderTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderTypeWithAggregatesFilter<$PrismaModel> | $Enums.WorkOrderType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkOrderTypeFilter<$PrismaModel>
    _max?: NestedEnumWorkOrderTypeFilter<$PrismaModel>
  }

  export type NestedEnumWorkOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkOrderStatus | EnumWorkOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkOrderStatus[] | ListEnumWorkOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.WorkOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumWorkOrderStatusFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumIntervalTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.IntervalType | EnumIntervalTypeFieldRefInput<$PrismaModel>
    in?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumIntervalTypeFilter<$PrismaModel> | $Enums.IntervalType
  }

  export type NestedEnumIntervalTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IntervalType | EnumIntervalTypeFieldRefInput<$PrismaModel>
    in?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.IntervalType[] | ListEnumIntervalTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumIntervalTypeWithAggregatesFilter<$PrismaModel> | $Enums.IntervalType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIntervalTypeFilter<$PrismaModel>
    _max?: NestedEnumIntervalTypeFilter<$PrismaModel>
  }

  export type NestedEnumFuelSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.FuelSource | EnumFuelSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFuelSourceFilter<$PrismaModel> | $Enums.FuelSource
  }

  export type NestedEnumFuelSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FuelSource | EnumFuelSourceFieldRefInput<$PrismaModel>
    in?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.FuelSource[] | ListEnumFuelSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumFuelSourceWithAggregatesFilter<$PrismaModel> | $Enums.FuelSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFuelSourceFilter<$PrismaModel>
    _max?: NestedEnumFuelSourceFilter<$PrismaModel>
  }

  export type NestedEnumAlertTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertType | EnumAlertTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertTypeFilter<$PrismaModel> | $Enums.AlertType
  }

  export type NestedEnumAlertSeverityFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertSeverity | EnumAlertSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertSeverityFilter<$PrismaModel> | $Enums.AlertSeverity
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumAlertTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertType | EnumAlertTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertType[] | ListEnumAlertTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertTypeWithAggregatesFilter<$PrismaModel> | $Enums.AlertType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlertTypeFilter<$PrismaModel>
    _max?: NestedEnumAlertTypeFilter<$PrismaModel>
  }

  export type NestedEnumAlertSeverityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlertSeverity | EnumAlertSeverityFieldRefInput<$PrismaModel>
    in?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    notIn?: $Enums.AlertSeverity[] | ListEnumAlertSeverityFieldRefInput<$PrismaModel>
    not?: NestedEnumAlertSeverityWithAggregatesFilter<$PrismaModel> | $Enums.AlertSeverity
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlertSeverityFilter<$PrismaModel>
    _max?: NestedEnumAlertSeverityFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumIssueStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueStatus | EnumIssueStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueStatusFilter<$PrismaModel> | $Enums.IssueStatus
  }

  export type NestedEnumIssueStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IssueStatus | EnumIssueStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IssueStatus[] | ListEnumIssueStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIssueStatusWithAggregatesFilter<$PrismaModel> | $Enums.IssueStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIssueStatusFilter<$PrismaModel>
    _max?: NestedEnumIssueStatusFilter<$PrismaModel>
  }

  export type VehicleCreateWithoutDriverInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutDriverInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutDriverInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput>
  }

  export type VehicleCreateManyDriverInputEnvelope = {
    data: VehicleCreateManyDriverInput | VehicleCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type WorkOrderCreateWithoutCreatedByInput = {
    id?: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutWorkOrdersInput
  }

  export type WorkOrderUncheckedCreateWithoutCreatedByInput = {
    id?: string
    vehicleId: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WorkOrderCreateOrConnectWithoutCreatedByInput = {
    where: WorkOrderWhereUniqueInput
    create: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput>
  }

  export type WorkOrderCreateManyCreatedByInputEnvelope = {
    data: WorkOrderCreateManyCreatedByInput | WorkOrderCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type FuelRecordCreateWithoutCreatedByInput = {
    id?: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutFuelRecordsInput
  }

  export type FuelRecordUncheckedCreateWithoutCreatedByInput = {
    id?: string
    vehicleId: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
  }

  export type FuelRecordCreateOrConnectWithoutCreatedByInput = {
    where: FuelRecordWhereUniqueInput
    create: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput>
  }

  export type FuelRecordCreateManyCreatedByInputEnvelope = {
    data: FuelRecordCreateManyCreatedByInput | FuelRecordCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type IssueReportCreateWithoutReportedByInput = {
    id?: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicle: VehicleCreateNestedOneWithoutIssueReportsInput
  }

  export type IssueReportUncheckedCreateWithoutReportedByInput = {
    id?: string
    vehicleId: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IssueReportCreateOrConnectWithoutReportedByInput = {
    where: IssueReportWhereUniqueInput
    create: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput>
  }

  export type IssueReportCreateManyReportedByInputEnvelope = {
    data: IssueReportCreateManyReportedByInput | IssueReportCreateManyReportedByInput[]
    skipDuplicates?: boolean
  }

  export type VehicleUpsertWithWhereUniqueWithoutDriverInput = {
    where: VehicleWhereUniqueInput
    update: XOR<VehicleUpdateWithoutDriverInput, VehicleUncheckedUpdateWithoutDriverInput>
    create: XOR<VehicleCreateWithoutDriverInput, VehicleUncheckedCreateWithoutDriverInput>
  }

  export type VehicleUpdateWithWhereUniqueWithoutDriverInput = {
    where: VehicleWhereUniqueInput
    data: XOR<VehicleUpdateWithoutDriverInput, VehicleUncheckedUpdateWithoutDriverInput>
  }

  export type VehicleUpdateManyWithWhereWithoutDriverInput = {
    where: VehicleScalarWhereInput
    data: XOR<VehicleUpdateManyMutationInput, VehicleUncheckedUpdateManyWithoutDriverInput>
  }

  export type VehicleScalarWhereInput = {
    AND?: VehicleScalarWhereInput | VehicleScalarWhereInput[]
    OR?: VehicleScalarWhereInput[]
    NOT?: VehicleScalarWhereInput | VehicleScalarWhereInput[]
    id?: StringFilter<"Vehicle"> | string
    plateNumber?: StringFilter<"Vehicle"> | string
    brand?: StringFilter<"Vehicle"> | string
    model?: StringFilter<"Vehicle"> | string
    year?: IntFilter<"Vehicle"> | number
    vehicleType?: StringFilter<"Vehicle"> | string
    registeredDate?: DateTimeFilter<"Vehicle"> | Date | string
    status?: EnumVehicleStatusFilter<"Vehicle"> | $Enums.VehicleStatus
    currentMileage?: FloatFilter<"Vehicle"> | number
    mileageSource?: EnumMileageSourceFilter<"Vehicle"> | $Enums.MileageSource
    branch?: StringNullableFilter<"Vehicle"> | string | null
    photoUrl?: StringNullableFilter<"Vehicle"> | string | null
    createdAt?: DateTimeFilter<"Vehicle"> | Date | string
    updatedAt?: DateTimeFilter<"Vehicle"> | Date | string
    driverId?: StringNullableFilter<"Vehicle"> | string | null
  }

  export type WorkOrderUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: WorkOrderWhereUniqueInput
    update: XOR<WorkOrderUpdateWithoutCreatedByInput, WorkOrderUncheckedUpdateWithoutCreatedByInput>
    create: XOR<WorkOrderCreateWithoutCreatedByInput, WorkOrderUncheckedCreateWithoutCreatedByInput>
  }

  export type WorkOrderUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: WorkOrderWhereUniqueInput
    data: XOR<WorkOrderUpdateWithoutCreatedByInput, WorkOrderUncheckedUpdateWithoutCreatedByInput>
  }

  export type WorkOrderUpdateManyWithWhereWithoutCreatedByInput = {
    where: WorkOrderScalarWhereInput
    data: XOR<WorkOrderUpdateManyMutationInput, WorkOrderUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type WorkOrderScalarWhereInput = {
    AND?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
    OR?: WorkOrderScalarWhereInput[]
    NOT?: WorkOrderScalarWhereInput | WorkOrderScalarWhereInput[]
    id?: StringFilter<"WorkOrder"> | string
    vehicleId?: StringFilter<"WorkOrder"> | string
    type?: EnumWorkOrderTypeFilter<"WorkOrder"> | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFilter<"WorkOrder"> | $Enums.WorkOrderStatus
    description?: StringFilter<"WorkOrder"> | string
    garage?: StringNullableFilter<"WorkOrder"> | string | null
    cost?: FloatNullableFilter<"WorkOrder"> | number | null
    mileageAtService?: FloatNullableFilter<"WorkOrder"> | number | null
    partsReplaced?: JsonNullableFilter<"WorkOrder">
    completedAt?: DateTimeNullableFilter<"WorkOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"WorkOrder"> | Date | string
    updatedAt?: DateTimeFilter<"WorkOrder"> | Date | string
    createdById?: StringFilter<"WorkOrder"> | string
  }

  export type FuelRecordUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: FuelRecordWhereUniqueInput
    update: XOR<FuelRecordUpdateWithoutCreatedByInput, FuelRecordUncheckedUpdateWithoutCreatedByInput>
    create: XOR<FuelRecordCreateWithoutCreatedByInput, FuelRecordUncheckedCreateWithoutCreatedByInput>
  }

  export type FuelRecordUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: FuelRecordWhereUniqueInput
    data: XOR<FuelRecordUpdateWithoutCreatedByInput, FuelRecordUncheckedUpdateWithoutCreatedByInput>
  }

  export type FuelRecordUpdateManyWithWhereWithoutCreatedByInput = {
    where: FuelRecordScalarWhereInput
    data: XOR<FuelRecordUpdateManyMutationInput, FuelRecordUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type FuelRecordScalarWhereInput = {
    AND?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
    OR?: FuelRecordScalarWhereInput[]
    NOT?: FuelRecordScalarWhereInput | FuelRecordScalarWhereInput[]
    id?: StringFilter<"FuelRecord"> | string
    vehicleId?: StringFilter<"FuelRecord"> | string
    date?: DateTimeFilter<"FuelRecord"> | Date | string
    liters?: FloatFilter<"FuelRecord"> | number
    amount?: FloatFilter<"FuelRecord"> | number
    mileageAtFill?: FloatFilter<"FuelRecord"> | number
    station?: StringNullableFilter<"FuelRecord"> | string | null
    source?: EnumFuelSourceFilter<"FuelRecord"> | $Enums.FuelSource
    createdAt?: DateTimeFilter<"FuelRecord"> | Date | string
    createdById?: StringFilter<"FuelRecord"> | string
  }

  export type IssueReportUpsertWithWhereUniqueWithoutReportedByInput = {
    where: IssueReportWhereUniqueInput
    update: XOR<IssueReportUpdateWithoutReportedByInput, IssueReportUncheckedUpdateWithoutReportedByInput>
    create: XOR<IssueReportCreateWithoutReportedByInput, IssueReportUncheckedCreateWithoutReportedByInput>
  }

  export type IssueReportUpdateWithWhereUniqueWithoutReportedByInput = {
    where: IssueReportWhereUniqueInput
    data: XOR<IssueReportUpdateWithoutReportedByInput, IssueReportUncheckedUpdateWithoutReportedByInput>
  }

  export type IssueReportUpdateManyWithWhereWithoutReportedByInput = {
    where: IssueReportScalarWhereInput
    data: XOR<IssueReportUpdateManyMutationInput, IssueReportUncheckedUpdateManyWithoutReportedByInput>
  }

  export type IssueReportScalarWhereInput = {
    AND?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
    OR?: IssueReportScalarWhereInput[]
    NOT?: IssueReportScalarWhereInput | IssueReportScalarWhereInput[]
    id?: StringFilter<"IssueReport"> | string
    vehicleId?: StringFilter<"IssueReport"> | string
    reportedById?: StringFilter<"IssueReport"> | string
    description?: StringFilter<"IssueReport"> | string
    status?: EnumIssueStatusFilter<"IssueReport"> | $Enums.IssueStatus
    createdAt?: DateTimeFilter<"IssueReport"> | Date | string
    updatedAt?: DateTimeFilter<"IssueReport"> | Date | string
  }

  export type UserCreateWithoutVehiclesInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workOrders?: WorkOrderCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportCreateNestedManyWithoutReportedByInput
  }

  export type UserUncheckedCreateWithoutVehiclesInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutReportedByInput
  }

  export type UserCreateOrConnectWithoutVehiclesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutVehiclesInput, UserUncheckedCreateWithoutVehiclesInput>
  }

  export type VehicleDocumentCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
  }

  export type VehicleDocumentUncheckedCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
  }

  export type VehicleDocumentCreateOrConnectWithoutVehicleInput = {
    where: VehicleDocumentWhereUniqueInput
    create: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput>
  }

  export type VehicleDocumentCreateManyVehicleInputEnvelope = {
    data: VehicleDocumentCreateManyVehicleInput | VehicleDocumentCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type WorkOrderCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy: UserCreateNestedOneWithoutWorkOrdersInput
  }

  export type WorkOrderUncheckedCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type WorkOrderCreateOrConnectWithoutVehicleInput = {
    where: WorkOrderWhereUniqueInput
    create: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput>
  }

  export type WorkOrderCreateManyVehicleInputEnvelope = {
    data: WorkOrderCreateManyVehicleInput | WorkOrderCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type MaintenanceScheduleCreateWithoutVehicleInput = {
    id?: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaintenanceScheduleUncheckedCreateWithoutVehicleInput = {
    id?: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaintenanceScheduleCreateOrConnectWithoutVehicleInput = {
    where: MaintenanceScheduleWhereUniqueInput
    create: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput>
  }

  export type MaintenanceScheduleCreateManyVehicleInputEnvelope = {
    data: MaintenanceScheduleCreateManyVehicleInput | MaintenanceScheduleCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type FuelRecordCreateWithoutVehicleInput = {
    id?: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    createdBy: UserCreateNestedOneWithoutFuelRecordsInput
  }

  export type FuelRecordUncheckedCreateWithoutVehicleInput = {
    id?: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    createdById: string
  }

  export type FuelRecordCreateOrConnectWithoutVehicleInput = {
    where: FuelRecordWhereUniqueInput
    create: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput>
  }

  export type FuelRecordCreateManyVehicleInputEnvelope = {
    data: FuelRecordCreateManyVehicleInput | FuelRecordCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type AlertCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.AlertType
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type AlertUncheckedCreateWithoutVehicleInput = {
    id?: string
    type: $Enums.AlertType
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type AlertCreateOrConnectWithoutVehicleInput = {
    where: AlertWhereUniqueInput
    create: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput>
  }

  export type AlertCreateManyVehicleInputEnvelope = {
    data: AlertCreateManyVehicleInput | AlertCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type IssueReportCreateWithoutVehicleInput = {
    id?: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    reportedBy: UserCreateNestedOneWithoutIssueReportsInput
  }

  export type IssueReportUncheckedCreateWithoutVehicleInput = {
    id?: string
    reportedById: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IssueReportCreateOrConnectWithoutVehicleInput = {
    where: IssueReportWhereUniqueInput
    create: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput>
  }

  export type IssueReportCreateManyVehicleInputEnvelope = {
    data: IssueReportCreateManyVehicleInput | IssueReportCreateManyVehicleInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutVehiclesInput = {
    update: XOR<UserUpdateWithoutVehiclesInput, UserUncheckedUpdateWithoutVehiclesInput>
    create: XOR<UserCreateWithoutVehiclesInput, UserUncheckedCreateWithoutVehiclesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutVehiclesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutVehiclesInput, UserUncheckedUpdateWithoutVehiclesInput>
  }

  export type UserUpdateWithoutVehiclesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workOrders?: WorkOrderUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUpdateManyWithoutReportedByNestedInput
  }

  export type UserUncheckedUpdateWithoutVehiclesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workOrders?: WorkOrderUncheckedUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutReportedByNestedInput
  }

  export type VehicleDocumentUpsertWithWhereUniqueWithoutVehicleInput = {
    where: VehicleDocumentWhereUniqueInput
    update: XOR<VehicleDocumentUpdateWithoutVehicleInput, VehicleDocumentUncheckedUpdateWithoutVehicleInput>
    create: XOR<VehicleDocumentCreateWithoutVehicleInput, VehicleDocumentUncheckedCreateWithoutVehicleInput>
  }

  export type VehicleDocumentUpdateWithWhereUniqueWithoutVehicleInput = {
    where: VehicleDocumentWhereUniqueInput
    data: XOR<VehicleDocumentUpdateWithoutVehicleInput, VehicleDocumentUncheckedUpdateWithoutVehicleInput>
  }

  export type VehicleDocumentUpdateManyWithWhereWithoutVehicleInput = {
    where: VehicleDocumentScalarWhereInput
    data: XOR<VehicleDocumentUpdateManyMutationInput, VehicleDocumentUncheckedUpdateManyWithoutVehicleInput>
  }

  export type VehicleDocumentScalarWhereInput = {
    AND?: VehicleDocumentScalarWhereInput | VehicleDocumentScalarWhereInput[]
    OR?: VehicleDocumentScalarWhereInput[]
    NOT?: VehicleDocumentScalarWhereInput | VehicleDocumentScalarWhereInput[]
    id?: StringFilter<"VehicleDocument"> | string
    vehicleId?: StringFilter<"VehicleDocument"> | string
    type?: EnumDocumentTypeFilter<"VehicleDocument"> | $Enums.DocumentType
    expiryDate?: DateTimeFilter<"VehicleDocument"> | Date | string
    fileUrl?: StringNullableFilter<"VehicleDocument"> | string | null
    createdAt?: DateTimeFilter<"VehicleDocument"> | Date | string
  }

  export type WorkOrderUpsertWithWhereUniqueWithoutVehicleInput = {
    where: WorkOrderWhereUniqueInput
    update: XOR<WorkOrderUpdateWithoutVehicleInput, WorkOrderUncheckedUpdateWithoutVehicleInput>
    create: XOR<WorkOrderCreateWithoutVehicleInput, WorkOrderUncheckedCreateWithoutVehicleInput>
  }

  export type WorkOrderUpdateWithWhereUniqueWithoutVehicleInput = {
    where: WorkOrderWhereUniqueInput
    data: XOR<WorkOrderUpdateWithoutVehicleInput, WorkOrderUncheckedUpdateWithoutVehicleInput>
  }

  export type WorkOrderUpdateManyWithWhereWithoutVehicleInput = {
    where: WorkOrderScalarWhereInput
    data: XOR<WorkOrderUpdateManyMutationInput, WorkOrderUncheckedUpdateManyWithoutVehicleInput>
  }

  export type MaintenanceScheduleUpsertWithWhereUniqueWithoutVehicleInput = {
    where: MaintenanceScheduleWhereUniqueInput
    update: XOR<MaintenanceScheduleUpdateWithoutVehicleInput, MaintenanceScheduleUncheckedUpdateWithoutVehicleInput>
    create: XOR<MaintenanceScheduleCreateWithoutVehicleInput, MaintenanceScheduleUncheckedCreateWithoutVehicleInput>
  }

  export type MaintenanceScheduleUpdateWithWhereUniqueWithoutVehicleInput = {
    where: MaintenanceScheduleWhereUniqueInput
    data: XOR<MaintenanceScheduleUpdateWithoutVehicleInput, MaintenanceScheduleUncheckedUpdateWithoutVehicleInput>
  }

  export type MaintenanceScheduleUpdateManyWithWhereWithoutVehicleInput = {
    where: MaintenanceScheduleScalarWhereInput
    data: XOR<MaintenanceScheduleUpdateManyMutationInput, MaintenanceScheduleUncheckedUpdateManyWithoutVehicleInput>
  }

  export type MaintenanceScheduleScalarWhereInput = {
    AND?: MaintenanceScheduleScalarWhereInput | MaintenanceScheduleScalarWhereInput[]
    OR?: MaintenanceScheduleScalarWhereInput[]
    NOT?: MaintenanceScheduleScalarWhereInput | MaintenanceScheduleScalarWhereInput[]
    id?: StringFilter<"MaintenanceSchedule"> | string
    vehicleId?: StringFilter<"MaintenanceSchedule"> | string
    intervalType?: EnumIntervalTypeFilter<"MaintenanceSchedule"> | $Enums.IntervalType
    intervalValue?: FloatFilter<"MaintenanceSchedule"> | number
    lastServiceMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    lastServiceDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    nextDueMileage?: FloatNullableFilter<"MaintenanceSchedule"> | number | null
    nextDueDate?: DateTimeNullableFilter<"MaintenanceSchedule"> | Date | string | null
    createdAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"MaintenanceSchedule"> | Date | string
  }

  export type FuelRecordUpsertWithWhereUniqueWithoutVehicleInput = {
    where: FuelRecordWhereUniqueInput
    update: XOR<FuelRecordUpdateWithoutVehicleInput, FuelRecordUncheckedUpdateWithoutVehicleInput>
    create: XOR<FuelRecordCreateWithoutVehicleInput, FuelRecordUncheckedCreateWithoutVehicleInput>
  }

  export type FuelRecordUpdateWithWhereUniqueWithoutVehicleInput = {
    where: FuelRecordWhereUniqueInput
    data: XOR<FuelRecordUpdateWithoutVehicleInput, FuelRecordUncheckedUpdateWithoutVehicleInput>
  }

  export type FuelRecordUpdateManyWithWhereWithoutVehicleInput = {
    where: FuelRecordScalarWhereInput
    data: XOR<FuelRecordUpdateManyMutationInput, FuelRecordUncheckedUpdateManyWithoutVehicleInput>
  }

  export type AlertUpsertWithWhereUniqueWithoutVehicleInput = {
    where: AlertWhereUniqueInput
    update: XOR<AlertUpdateWithoutVehicleInput, AlertUncheckedUpdateWithoutVehicleInput>
    create: XOR<AlertCreateWithoutVehicleInput, AlertUncheckedCreateWithoutVehicleInput>
  }

  export type AlertUpdateWithWhereUniqueWithoutVehicleInput = {
    where: AlertWhereUniqueInput
    data: XOR<AlertUpdateWithoutVehicleInput, AlertUncheckedUpdateWithoutVehicleInput>
  }

  export type AlertUpdateManyWithWhereWithoutVehicleInput = {
    where: AlertScalarWhereInput
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyWithoutVehicleInput>
  }

  export type AlertScalarWhereInput = {
    AND?: AlertScalarWhereInput | AlertScalarWhereInput[]
    OR?: AlertScalarWhereInput[]
    NOT?: AlertScalarWhereInput | AlertScalarWhereInput[]
    id?: StringFilter<"Alert"> | string
    type?: EnumAlertTypeFilter<"Alert"> | $Enums.AlertType
    relatedVehicleId?: StringFilter<"Alert"> | string
    severity?: EnumAlertSeverityFilter<"Alert"> | $Enums.AlertSeverity
    message?: StringFilter<"Alert"> | string
    isRead?: BoolFilter<"Alert"> | boolean
    createdAt?: DateTimeFilter<"Alert"> | Date | string
  }

  export type IssueReportUpsertWithWhereUniqueWithoutVehicleInput = {
    where: IssueReportWhereUniqueInput
    update: XOR<IssueReportUpdateWithoutVehicleInput, IssueReportUncheckedUpdateWithoutVehicleInput>
    create: XOR<IssueReportCreateWithoutVehicleInput, IssueReportUncheckedCreateWithoutVehicleInput>
  }

  export type IssueReportUpdateWithWhereUniqueWithoutVehicleInput = {
    where: IssueReportWhereUniqueInput
    data: XOR<IssueReportUpdateWithoutVehicleInput, IssueReportUncheckedUpdateWithoutVehicleInput>
  }

  export type IssueReportUpdateManyWithWhereWithoutVehicleInput = {
    where: IssueReportScalarWhereInput
    data: XOR<IssueReportUpdateManyMutationInput, IssueReportUncheckedUpdateManyWithoutVehicleInput>
  }

  export type VehicleCreateWithoutDocumentsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutDocumentsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutDocumentsInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutDocumentsInput, VehicleUncheckedCreateWithoutDocumentsInput>
  }

  export type VehicleUpsertWithoutDocumentsInput = {
    update: XOR<VehicleUpdateWithoutDocumentsInput, VehicleUncheckedUpdateWithoutDocumentsInput>
    create: XOR<VehicleCreateWithoutDocumentsInput, VehicleUncheckedCreateWithoutDocumentsInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutDocumentsInput, VehicleUncheckedUpdateWithoutDocumentsInput>
  }

  export type VehicleUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleCreateWithoutWorkOrdersInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutWorkOrdersInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutWorkOrdersInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutWorkOrdersInput, VehicleUncheckedCreateWithoutWorkOrdersInput>
  }

  export type UserCreateWithoutWorkOrdersInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleCreateNestedManyWithoutDriverInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportCreateNestedManyWithoutReportedByInput
  }

  export type UserUncheckedCreateWithoutWorkOrdersInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleUncheckedCreateNestedManyWithoutDriverInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutReportedByInput
  }

  export type UserCreateOrConnectWithoutWorkOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutWorkOrdersInput, UserUncheckedCreateWithoutWorkOrdersInput>
  }

  export type VehicleUpsertWithoutWorkOrdersInput = {
    update: XOR<VehicleUpdateWithoutWorkOrdersInput, VehicleUncheckedUpdateWithoutWorkOrdersInput>
    create: XOR<VehicleCreateWithoutWorkOrdersInput, VehicleUncheckedCreateWithoutWorkOrdersInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutWorkOrdersInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutWorkOrdersInput, VehicleUncheckedUpdateWithoutWorkOrdersInput>
  }

  export type VehicleUpdateWithoutWorkOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutWorkOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type UserUpsertWithoutWorkOrdersInput = {
    update: XOR<UserUpdateWithoutWorkOrdersInput, UserUncheckedUpdateWithoutWorkOrdersInput>
    create: XOR<UserCreateWithoutWorkOrdersInput, UserUncheckedCreateWithoutWorkOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutWorkOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutWorkOrdersInput, UserUncheckedUpdateWithoutWorkOrdersInput>
  }

  export type UserUpdateWithoutWorkOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUpdateManyWithoutDriverNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUpdateManyWithoutReportedByNestedInput
  }

  export type UserUncheckedUpdateWithoutWorkOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUncheckedUpdateManyWithoutDriverNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutReportedByNestedInput
  }

  export type VehicleCreateWithoutMaintenanceSchedulesInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutMaintenanceSchedulesInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutMaintenanceSchedulesInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutMaintenanceSchedulesInput, VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>
  }

  export type VehicleUpsertWithoutMaintenanceSchedulesInput = {
    update: XOR<VehicleUpdateWithoutMaintenanceSchedulesInput, VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>
    create: XOR<VehicleCreateWithoutMaintenanceSchedulesInput, VehicleUncheckedCreateWithoutMaintenanceSchedulesInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutMaintenanceSchedulesInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutMaintenanceSchedulesInput, VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput>
  }

  export type VehicleUpdateWithoutMaintenanceSchedulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutMaintenanceSchedulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleCreateWithoutFuelRecordsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutFuelRecordsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutFuelRecordsInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutFuelRecordsInput, VehicleUncheckedCreateWithoutFuelRecordsInput>
  }

  export type UserCreateWithoutFuelRecordsInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportCreateNestedManyWithoutReportedByInput
  }

  export type UserUncheckedCreateWithoutFuelRecordsInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleUncheckedCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutCreatedByInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutReportedByInput
  }

  export type UserCreateOrConnectWithoutFuelRecordsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFuelRecordsInput, UserUncheckedCreateWithoutFuelRecordsInput>
  }

  export type VehicleUpsertWithoutFuelRecordsInput = {
    update: XOR<VehicleUpdateWithoutFuelRecordsInput, VehicleUncheckedUpdateWithoutFuelRecordsInput>
    create: XOR<VehicleCreateWithoutFuelRecordsInput, VehicleUncheckedCreateWithoutFuelRecordsInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutFuelRecordsInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutFuelRecordsInput, VehicleUncheckedUpdateWithoutFuelRecordsInput>
  }

  export type VehicleUpdateWithoutFuelRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutFuelRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type UserUpsertWithoutFuelRecordsInput = {
    update: XOR<UserUpdateWithoutFuelRecordsInput, UserUncheckedUpdateWithoutFuelRecordsInput>
    create: XOR<UserCreateWithoutFuelRecordsInput, UserUncheckedCreateWithoutFuelRecordsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutFuelRecordsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutFuelRecordsInput, UserUncheckedUpdateWithoutFuelRecordsInput>
  }

  export type UserUpdateWithoutFuelRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUpdateManyWithoutReportedByNestedInput
  }

  export type UserUncheckedUpdateWithoutFuelRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUncheckedUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutCreatedByNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutReportedByNestedInput
  }

  export type VehicleCreateWithoutAlertsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutAlertsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    issueReports?: IssueReportUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutAlertsInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutAlertsInput, VehicleUncheckedCreateWithoutAlertsInput>
  }

  export type VehicleUpsertWithoutAlertsInput = {
    update: XOR<VehicleUpdateWithoutAlertsInput, VehicleUncheckedUpdateWithoutAlertsInput>
    create: XOR<VehicleCreateWithoutAlertsInput, VehicleUncheckedCreateWithoutAlertsInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutAlertsInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutAlertsInput, VehicleUncheckedUpdateWithoutAlertsInput>
  }

  export type VehicleUpdateWithoutAlertsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutAlertsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleCreateWithoutIssueReportsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driver?: UserCreateNestedOneWithoutVehiclesInput
    documents?: VehicleDocumentCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutVehicleInput
    alerts?: AlertCreateNestedManyWithoutVehicleInput
  }

  export type VehicleUncheckedCreateWithoutIssueReportsInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    driverId?: string | null
    documents?: VehicleDocumentUncheckedCreateNestedManyWithoutVehicleInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutVehicleInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedCreateNestedManyWithoutVehicleInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutVehicleInput
    alerts?: AlertUncheckedCreateNestedManyWithoutVehicleInput
  }

  export type VehicleCreateOrConnectWithoutIssueReportsInput = {
    where: VehicleWhereUniqueInput
    create: XOR<VehicleCreateWithoutIssueReportsInput, VehicleUncheckedCreateWithoutIssueReportsInput>
  }

  export type UserCreateWithoutIssueReportsInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutIssueReportsInput = {
    id?: string
    name: string
    email: string
    password: string
    role?: $Enums.Role
    branch?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vehicles?: VehicleUncheckedCreateNestedManyWithoutDriverInput
    workOrders?: WorkOrderUncheckedCreateNestedManyWithoutCreatedByInput
    fuelRecords?: FuelRecordUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutIssueReportsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutIssueReportsInput, UserUncheckedCreateWithoutIssueReportsInput>
  }

  export type VehicleUpsertWithoutIssueReportsInput = {
    update: XOR<VehicleUpdateWithoutIssueReportsInput, VehicleUncheckedUpdateWithoutIssueReportsInput>
    create: XOR<VehicleCreateWithoutIssueReportsInput, VehicleUncheckedCreateWithoutIssueReportsInput>
    where?: VehicleWhereInput
  }

  export type VehicleUpdateToOneWithWhereWithoutIssueReportsInput = {
    where?: VehicleWhereInput
    data: XOR<VehicleUpdateWithoutIssueReportsInput, VehicleUncheckedUpdateWithoutIssueReportsInput>
  }

  export type VehicleUpdateWithoutIssueReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: UserUpdateOneWithoutVehiclesNestedInput
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutIssueReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driverId?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type UserUpsertWithoutIssueReportsInput = {
    update: XOR<UserUpdateWithoutIssueReportsInput, UserUncheckedUpdateWithoutIssueReportsInput>
    create: XOR<UserCreateWithoutIssueReportsInput, UserUncheckedCreateWithoutIssueReportsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutIssueReportsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutIssueReportsInput, UserUncheckedUpdateWithoutIssueReportsInput>
  }

  export type UserUpdateWithoutIssueReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutIssueReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicles?: VehicleUncheckedUpdateManyWithoutDriverNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutCreatedByNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type VehicleCreateManyDriverInput = {
    id?: string
    plateNumber: string
    brand: string
    model: string
    year: number
    vehicleType: string
    registeredDate: Date | string
    status?: $Enums.VehicleStatus
    currentMileage?: number
    mileageSource?: $Enums.MileageSource
    branch?: string | null
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WorkOrderCreateManyCreatedByInput = {
    id?: string
    vehicleId: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FuelRecordCreateManyCreatedByInput = {
    id?: string
    vehicleId: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
  }

  export type IssueReportCreateManyReportedByInput = {
    id?: string
    vehicleId: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VehicleUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: VehicleDocumentUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: VehicleDocumentUncheckedUpdateManyWithoutVehicleNestedInput
    workOrders?: WorkOrderUncheckedUpdateManyWithoutVehicleNestedInput
    maintenanceSchedules?: MaintenanceScheduleUncheckedUpdateManyWithoutVehicleNestedInput
    fuelRecords?: FuelRecordUncheckedUpdateManyWithoutVehicleNestedInput
    alerts?: AlertUncheckedUpdateManyWithoutVehicleNestedInput
    issueReports?: IssueReportUncheckedUpdateManyWithoutVehicleNestedInput
  }

  export type VehicleUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    plateNumber?: StringFieldUpdateOperationsInput | string
    brand?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    vehicleType?: StringFieldUpdateOperationsInput | string
    registeredDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumVehicleStatusFieldUpdateOperationsInput | $Enums.VehicleStatus
    currentMileage?: FloatFieldUpdateOperationsInput | number
    mileageSource?: EnumMileageSourceFieldUpdateOperationsInput | $Enums.MileageSource
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkOrderUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutWorkOrdersNestedInput
  }

  export type WorkOrderUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkOrderUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelRecordUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutFuelRecordsNestedInput
  }

  export type FuelRecordUncheckedUpdateWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelRecordUncheckedUpdateManyWithoutCreatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportUpdateWithoutReportedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicle?: VehicleUpdateOneRequiredWithoutIssueReportsNestedInput
  }

  export type IssueReportUncheckedUpdateWithoutReportedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportUncheckedUpdateManyWithoutReportedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    vehicleId?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleDocumentCreateManyVehicleInput = {
    id?: string
    type: $Enums.DocumentType
    expiryDate: Date | string
    fileUrl?: string | null
    createdAt?: Date | string
  }

  export type WorkOrderCreateManyVehicleInput = {
    id?: string
    type: $Enums.WorkOrderType
    status?: $Enums.WorkOrderStatus
    description: string
    garage?: string | null
    cost?: number | null
    mileageAtService?: number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type MaintenanceScheduleCreateManyVehicleInput = {
    id?: string
    intervalType: $Enums.IntervalType
    intervalValue: number
    lastServiceMileage?: number | null
    lastServiceDate?: Date | string | null
    nextDueMileage?: number | null
    nextDueDate?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FuelRecordCreateManyVehicleInput = {
    id?: string
    date: Date | string
    liters: number
    amount: number
    mileageAtFill: number
    station?: string | null
    source?: $Enums.FuelSource
    createdAt?: Date | string
    createdById: string
  }

  export type AlertCreateManyVehicleInput = {
    id?: string
    type: $Enums.AlertType
    severity?: $Enums.AlertSeverity
    message: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type IssueReportCreateManyVehicleInput = {
    id?: string
    reportedById: string
    description: string
    status?: $Enums.IssueStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VehicleDocumentUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleDocumentUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehicleDocumentUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumDocumentTypeFieldUpdateOperationsInput | $Enums.DocumentType
    expiryDate?: DateTimeFieldUpdateOperationsInput | Date | string
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WorkOrderUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneRequiredWithoutWorkOrdersNestedInput
  }

  export type WorkOrderUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type WorkOrderUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumWorkOrderTypeFieldUpdateOperationsInput | $Enums.WorkOrderType
    status?: EnumWorkOrderStatusFieldUpdateOperationsInput | $Enums.WorkOrderStatus
    description?: StringFieldUpdateOperationsInput | string
    garage?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: NullableFloatFieldUpdateOperationsInput | number | null
    mileageAtService?: NullableFloatFieldUpdateOperationsInput | number | null
    partsReplaced?: NullableJsonNullValueInput | InputJsonValue
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type MaintenanceScheduleUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceScheduleUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceScheduleUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    intervalType?: EnumIntervalTypeFieldUpdateOperationsInput | $Enums.IntervalType
    intervalValue?: FloatFieldUpdateOperationsInput | number
    lastServiceMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    lastServiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    nextDueMileage?: NullableFloatFieldUpdateOperationsInput | number | null
    nextDueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelRecordUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneRequiredWithoutFuelRecordsNestedInput
  }

  export type FuelRecordUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type FuelRecordUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    liters?: FloatFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    mileageAtFill?: FloatFieldUpdateOperationsInput | number
    station?: NullableStringFieldUpdateOperationsInput | string | null
    source?: EnumFuelSourceFieldUpdateOperationsInput | $Enums.FuelSource
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type AlertUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumAlertTypeFieldUpdateOperationsInput | $Enums.AlertType
    severity?: EnumAlertSeverityFieldUpdateOperationsInput | $Enums.AlertSeverity
    message?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reportedBy?: UserUpdateOneRequiredWithoutIssueReportsNestedInput
  }

  export type IssueReportUncheckedUpdateWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportedById?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IssueReportUncheckedUpdateManyWithoutVehicleInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportedById?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumIssueStatusFieldUpdateOperationsInput | $Enums.IssueStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}