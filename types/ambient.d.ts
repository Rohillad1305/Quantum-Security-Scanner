/// <reference types="node" />

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface Element extends React.ReactElement<any, any> {}
  interface ElementClass extends React.Component<any> {
    render(): React.ReactNode;
  }
  interface ElementAttributesProperty {
    props: {};
  }
  interface ElementChildrenAttribute {
    children: {};
  }
}

declare namespace React {
  type ReactNode =
    | ReactElement
    | string
    | number
    | Iterable<ReactNode>
    | ReactPortal
    | boolean
    | null
    | undefined;

  type ReactPortal = any;
  type Component<P = {}, S = {}> = any;

  interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
    type: T;
    props: P;
    key: string | null;
  }

  type JSXElementConstructor<P> = ((props: P) => ReactElement<any, any> | null) | (new (props: P) => Component<any, any>);

  type FC<P = {}> = (props: P) => ReactElement<any, any> | null;
  type FunctionComponent<P = {}> = FC<P>;

  type CSSProperties = Record<string, any>;

  interface HTMLAttributes<T> {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    onClick?: (e: any) => void;
    id?: string;
    role?: string;
    tabIndex?: number;
    title?: string;
    [key: string]: any;
  }

  interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
    type?: "submit" | "reset" | "button";
    disabled?: boolean;
    onClick?: (e: any) => void;
  }

  interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
    type?: string;
    value?: string | number | readonly string[];
    defaultValue?: string | number | readonly string[];
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    step?: string | number;
    min?: string | number;
    max?: string | number;
    accept?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  }

  interface SelectHTMLAttributes<T> extends HTMLAttributes<T> {
    value?: string | number | readonly string[];
    defaultValue?: string | number | readonly string[];
    disabled?: boolean;
    required?: boolean;
    onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
  }

  interface ChangeEvent<T = Element> {
    target: T & { value: string; files?: FileList | null };
    currentTarget: T & { value: string; files?: FileList | null };
    preventDefault(): void;
    stopPropagation(): void;
  }

  interface FormEvent<T = Element> {
    preventDefault(): void;
    stopPropagation(): void;
    target: T;
    currentTarget: T;
  }

  function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
  function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  function useContext<T>(context: any): T;
  function createContext<T>(defaultValue: T): any;
  function useRef<T>(initialValue?: T): { current: T };
  function useMemo<T>(factory: () => T, deps?: any[]): T;
  function useCallback<T extends (...args: any[]) => any>(callback: T, deps?: any[]): T;
  function forwardRef<T, P = {}>(render: (props: P, ref: any) => ReactElement | null): (props: P & { ref?: any }) => ReactElement | null;

  const Fragment: any;
}

declare module "react" {
  export = React;
  export as namespace React;
}

declare module "react/jsx-runtime" {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module "react/jsx-dev-runtime" {
  export const jsxDEV: any;
  export const Fragment: any;
}

declare module "react-dom" {
  export function render(element: any, container: any): void;
  export function createPortal(children: any, container: any): any;
}

declare module "next" {
  export type Metadata = {
    title?: string | { default: string; template: string };
    description?: string;
    [key: string]: any;
  };
}

declare module "next/link" {
  import * as React from "react";
  const Link: React.FC<{
    href: string;
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
  }>;
  export default Link;
}

declare module "next/navigation" {
  export function useRouter(): {
    push(url: string): void;
    replace(url: string): void;
    prefetch(url: string): void;
    back(): void;
    forward(): void;
    refresh(): void;
  };
  export function usePathname(): string;
  export function useSearchParams(): URLSearchParams;
  export function notFound(): never;
}

declare module "next/server" {
  export class NextRequest extends Request {
    nextUrl: URL;
  }
  export class NextResponse extends Response {
    static json(body: any, init?: ResponseInit): NextResponse;
    static redirect(url: string | URL, status?: number): NextResponse;
    static next(): NextResponse;
    cookies: any;
  }
}

declare module "lucide-react" {
  import * as React from "react";
  export type Icon = React.FC<{
    size?: number | string;
    color?: string;
    className?: string;
    strokeWidth?: number | string;
    [key: string]: any;
  }>;
  export const Atom: Icon;
  export const Shield: Icon;
  export const ShieldCheck: Icon;
  export const ShieldAlert: Icon;
  export const Radio: Icon;
  export const FileCheck2: Icon;
  export const FileKey: Icon;
  export const Cpu: Icon;
  export const TrendingUp: Icon;
  export const FileText: Icon;
  export const Lock: Icon;
  export const ArrowRight: Icon;
  export const ArrowLeft: Icon;
  export const Sparkles: Icon;
  export const CheckCircle2: Icon;
  export const AlertOctagon: Icon;
  export const AlertTriangle: Icon;
  export const KeyRound: Icon;
  export const Layers: Icon;
  export const HelpCircle: Icon;
  export const Mail: Icon;
  export const UserCheck: Icon;
  export const Users: Icon;
  export const UserPlus: Icon;
  export const User: Icon;
  export const Edit2: Icon;
  export const Plus: Icon;
  export const Upload: Icon;
  export const Download: Icon;
  export const History: Icon;
  export const RefreshCw: Icon;
  export const GitCommit: Icon;
  export const Settings: Icon;
  export const Sliders: Icon;
  export const RotateCcw: Icon;
  export const Save: Icon;
  export const Building2: Icon;
  export const Server: Icon;
  export const Eye: Icon;
  export const Search: Icon;
  export const Filter: Icon;
  export const Info: Icon;
  export const Check: Icon;
  export const X: Icon;
  export const ChevronDown: Icon;
  export const ChevronRight: Icon;
  export const Play: Icon;
  export const Pause: Icon;
  export const HardDrive: Icon;
  export const Network: Icon;
  export const Key: Icon;
  export const Database: Icon;
  export const Globe: Icon;
  export const Activity: Icon;
  export const BarChart3: Icon;
  export const PieChart: Icon;
  export const LogOut: Icon;
  export const LogIn: Icon;
  export const Zap: Icon;
  export const Calendar: Icon;
  export const BookmarkPlus: Icon;
  export const BookmarkCheck: Icon;
  export const FileCode: Icon;
  export const GitPullRequest: Icon;
  export const Clock: Icon;
  export const AlertCircle: Icon;
  export const Edit: Icon;
  export const Calculator: Icon;
  export const CheckCircle: Icon;
}

declare module "class-variance-authority" {
  export type VariantProps<T extends (...args: any) => any> = any;
  export function cva(base?: string, config?: any): (...args: any[]) => string;
}

declare module "vitest" {
  export function describe(name: string, fn: () => void): void;
  export function it(name: string, fn: () => void | Promise<void>): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export function expect(actual: any): {
    toBe(expected: any): void;
    toEqual(expected: any): void;
    toBeGreaterThan(expected: number): void;
    toBeGreaterThanOrEqual(expected: number): void;
    toBeLessThan(expected: number): void;
    toBeLessThanOrEqual(expected: number): void;
    toContain(expected: any): void;
    toBeDefined(): void;
    toBeUndefined(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toThrow(expected?: any): void;
  };
}

declare module "bcryptjs" {
  export function hash(s: string, salt: number | string): Promise<string>;
  export function compare(s: string, hash: string): Promise<boolean>;
  export function genSalt(rounds?: number): Promise<string>;
}

declare module "@prisma/client" {
  export enum Role {
    ADMIN = "ADMIN",
    SECURITY_ANALYST = "SECURITY_ANALYST",
    VIEWER = "VIEWER",
  }

  export enum Criticality {
    CRITICAL = "CRITICAL",
    HIGH = "HIGH",
    MEDIUM = "MEDIUM",
    LOW = "LOW",
  }

  export enum Exposure {
    PUBLIC = "PUBLIC",
    PARTNER = "PARTNER",
    DMZ = "DMZ",
    INTERNAL = "INTERNAL",
  }

  export enum DataSensitivity {
    RESTRICTED = "RESTRICTED",
    CONFIDENTIAL = "CONFIDENTIAL",
    INTERNAL = "INTERNAL",
    PUBLIC = "PUBLIC",
  }

  export enum MigrationStatus {
    NOT_STARTED = "NOT_STARTED",
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED",
    EXEMPTED = "EXEMPTED",
  }

  export enum TaskPriority {
    P1 = "P1",
    P2 = "P2",
    P3 = "P3",
    P4 = "P4",
  }

  export enum RiskLevel {
    CRITICAL = "CRITICAL",
    HIGH = "HIGH",
    MEDIUM = "MEDIUM",
    LOW = "LOW",
  }

  export enum ScanType {
    MANUAL = "MANUAL",
    SCHEDULED = "SCHEDULED",
    FILE_IMPORT = "FILE_IMPORT",
  }

  export enum ScanStatus {
    PENDING = "PENDING",
    RUNNING = "RUNNING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
  }

  export class PrismaClient {
    [key: string]: any;
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
  }
}

declare module "framer-motion" {
  export const motion: any;
  export const AnimatePresence: any;
}

declare module "papaparse" {
  export function parse<T = any>(input: string, config?: any): { data: T[]; errors: any[]; meta: any };
  export function unparse(data: any[], config?: any): string;
}

declare module "jspdf" {
  export class jsPDF {
    constructor(options?: any);
    text(text: string, x: number, y: number, options?: any): void;
    setFontSize(size: number): void;
    setFont(fontName: string, fontStyle?: string): void;
    setTextColor(r: number, g: number, b: number): void;
    setDrawColor(r: number, g: number, b: number): void;
    setFillColor(r: number, g: number, b: number): void;
    rect(x: number, y: number, w: number, h: number, style?: string): void;
    line(x1: number, y1: number, x2: number, y2: number): void;
    addPage(): void;
    save(filename: string): void;
  }
  export default jsPDF;
}

declare module "jspdf-autotable" {
  export default function autoTable(doc: any, options: any): void;
}

declare module "@peculiar/x509" {
  export class X509Certificate {
    constructor(data: any);
    subject: string;
    issuer: string;
    notBefore: Date;
    notAfter: Date;
    serialNumber: string;
    signatureAlgorithm: { name: string; hash?: { name: string } };
    publicKey: {
      algorithm: { name: string; modulusLength?: number; namedCurve?: string };
    };
    extensions?: any[];
  }
}

declare module "recharts" {
  export const ResponsiveContainer: any;
  export const PieChart: any;
  export const Pie: any;
  export const Cell: any;
  export const BarChart: any;
  export const Bar: any;
  export const XAxis: any;
  export const YAxis: any;
  export const CartesianGrid: any;
  export const Tooltip: any;
  export const Legend: any;
  export const AreaChart: any;
  export const Area: any;
}
