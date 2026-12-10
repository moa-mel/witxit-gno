
const RPC_URL =
  process.env.NEXT_PUBLIC_GNO_RPC ||
  "https://rpc.onyx.testnets.gno.land:443";

export const REALM_PATH =
  process.env.NEXT_PUBLIC_WITTY_REALM_PATH || "";

function assertRealmConfigured() {
  if (!REALM_PATH || REALM_PATH.includes("YOUR_NAMESPACE")) {
    throw new Error(
      "Set NEXT_PUBLIC_WITTY_REALM_PATH to your deployed Witty realm path."
    );
  }
}

/**
 * Gno's JSON query endpoint accepts a base64-encoded expression.
 */
function encodeBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary);
}

function decodeBase64(value: string): string {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

  return new TextDecoder().decode(bytes);
}

async function queryRealm<T>(expression: string): Promise<T> {
  assertRealmConfigured();

  const response = await fetch(RPC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method: "abci_query",
      params: {
        path: "vm/qeval_json",
        data: encodeBase64(`${REALM_PATH}.${expression}`),
      },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Gno RPC returned HTTP ${response.status}.`);
  }

  const result = await response.json();

  if (result.error) {
    throw new Error(result.error.message || "Gno query failed.");
  }

  const responseBase = result.result?.response?.ResponseBase;
  const queryError = responseBase?.Error;

  if (queryError) {
    throw new Error(
      typeof queryError === "string"
        ? queryError
        : JSON.stringify(queryError)
    );
  }

  const data = responseBase?.Data;

  if (!data) {
    throw new Error("The Gno query returned no data.");
  }

  const decoded =
    typeof data === "string" ? decodeBase64(data) : JSON.stringify(data);

  try {
    return JSON.parse(decoded) as T;
  } catch {
    throw new Error(
      `Could not parse the Gno query result: ${decoded.slice(0, 200)}`
    );
  }
}

function quote(value: string): string {
  return JSON.stringify(value);
}

export interface Merchant {
  Address: string;
  DisplayName: string;
  ShopName: string;
  CreatedAtHeight: number;
  Active: boolean;
}

export interface OnChainSale {
  ID: string;
  MerchantAddress: string;
  CustomerAddress: string;
  Amount: number | string;
  Currency: string;
  PaymentMethod: "CASH" | "DIGITAL";
  Description: string;
  CreatedAtHeight: number;
  ConfirmedAtHeight: number;
  Confirmed: boolean;
}

export async function isMerchant(address: string): Promise<boolean> {
  return queryRealm<boolean>(
    `IsMerchant(${quote(address)})`
  );
}

export async function getMerchant(
  address: string
): Promise<Merchant> {
  return queryRealm<Merchant>(
    `GetMerchant(${quote(address)})`
  );
}

export async function getMerchantSales(
  address: string
): Promise<OnChainSale[]> {
  const ids = await queryRealm<string[]>(
    `GetMerchantSaleIDs(${quote(address)})`
  );

  if (!Array.isArray(ids) || ids.length === 0) {
    return [];
  }

  const sales = await Promise.all(
    ids.map((id) =>
      queryRealm<OnChainSale>(`GetSale(${quote(id)})`)
    )
  );

  return sales.reverse();
}

export async function getConfirmedSalesTotal(
  address: string
): Promise<number> {
  const result = await queryRealm<number | string>(
    `ConfirmedSalesTotal(${quote(address)})`
  );

  return Number(result);
}

export async function getConfirmedSalesCount(
  address: string
): Promise<number> {
  const result = await queryRealm<number | string>(
    `ConfirmedSalesCount(${quote(address)})`
  );

  return Number(result);
}
