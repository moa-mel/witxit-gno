
export interface AdenaAccount {
  address: string;
  chainId?: string;
  coins?: string;
  sequence?: string;
}

interface AdenaResponse<T = unknown> {
  code: number;
  status: "success" | "failure";
  message?: string;
  data: T;
}

interface AdenaTransactionResponse {
  code: number;
  status: "success" | "failure";
  message?: string;
  data?: {
    hash?: string;
    height?: string;
  };
}

interface AdenaProvider {
  AddEstablish(name: string): Promise<AdenaResponse>;
  GetAccount(): Promise<AdenaResponse<AdenaAccount>>;
  DoContract(input: {
    messages: Array<{
      type: string;
      value: Record<string, unknown>;
    }>;
    gasFee: number;
    gasWanted: number;
    memo?: string;
  }): Promise<AdenaTransactionResponse>;
}

declare global {
  interface Window {
    adena?: AdenaProvider;
  }
}

export function getAdena(): AdenaProvider {
  if (typeof window === "undefined" || !window.adena) {
    throw new Error(
      "Adena wallet was not detected. Install the Adena browser extension."
    );
  }

  return window.adena;
}

export async function connectAdena(): Promise<AdenaAccount> {
  const wallet = getAdena();

  const connection = await wallet.AddEstablish("Witty");

  if (connection.status !== "success") {
    throw new Error(connection.message || "Wallet connection was rejected.");
  }

  const response = await wallet.GetAccount();

  if (response.status !== "success" || !response.data?.address) {
    throw new Error("Could not retrieve your Adena wallet address.");
  }

  return response.data;
}

export async function callGnoFunction(
  address: string,
  realmPath: string,
  functionName: string,
  args: string[]
): Promise<string | undefined> {
  const wallet = getAdena();

  const response = await wallet.DoContract({
    messages: [
      {
        type: "/vm.m_call",
        value: {
          caller: address,
          send: "",
          pkg_path: realmPath,
          func: functionName,
          args,
        },
      },
    ],
    gasFee: 100000,
    gasWanted: 5000000,
    memo: `Witty: ${functionName}`,
  });

  if (response.status !== "success" || response.code !== 0) {
    throw new Error(response.message || `${functionName} transaction failed.`);
  }

  return response.data?.hash;
}
