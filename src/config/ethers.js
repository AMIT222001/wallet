import {ethers}from "ethers";
import { ENV } from "./env";
export const provider=new ethers.provider(ENV.RPC_URL);
export function getWallet(privateKey)
{
  return new ethers.Wallet(privateKey,provider);
}