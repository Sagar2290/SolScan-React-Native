import { useWalletStore } from "@/stores/wallet-store";

export const getRPC = () => {

  const isDevnet = useWalletStore.getState().isDevnet;

  return isDevnet
    ? "https://api.devnet.solana.com"
    : "https://api.mainnet-beta.solana.com";
};

export const rpc = async (method: string, params: any[]) => {
  const RPC = getRPC();
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.result;
};

export const getBalance = async (addr: string) => {
  const res = await rpc("getBalance", [addr]);
  return res.value / 1_000_000_000;
};

export const getTokens = async (addr: string) => {
  const res = await rpc("getTokenAccountsByOwner", [
    addr,
    {
      programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    },
    {
      encoding: "jsonParsed",
    },
  ]);

  return (res.value || [])
    .map((a: any) => ({
      mint: a.account.data.parsed.info.mint,
      amount: a.account.data.parsed.info.tokenAmount.uiAmount,
    }))
    .filter((t: any) => t.amount > 0);
};

export const getTxns = async (addr: string) => {
  const res = await rpc("getSignaturesForAddress", [addr, { limit: 10 }]);
  return res.map((s: any) => ({
    sig: s.signature,
    time: s.blockTime,
    ok: !s.err,
  }));
};

export const getTokenInfo = async (mint: string) => {
  return await rpc("getTokenSupply", [mint]);
};
