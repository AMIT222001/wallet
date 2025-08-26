import {ethers}from "ethers";
import { ENV } from "./env.js";
export const provider = new ethers.JsonRpcProvider(ENV.RPC_URL);

export function getWallet(privateKey)
{
  return new ethers.Wallet(privateKey,provider);
}