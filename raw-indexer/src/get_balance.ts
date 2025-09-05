import { MAINNET_GRAPHQL_URL } from "../utils";

const BALANCE_QUERY = `query Balance($address: Address, $assetId: AssetId) {
    balance(owner: $address, assetId: $assetId) {
      owner
      amount
      assetId
    }
  }`;
 
const BALANCE_ARGS = {
  address: '0x6c49291704aDc561074d887603c0C5E98B162b8662b746A1c945Bb1C71E40f79',
  assetId: '0xf8f8b6283d7fa5b672b530cbb84fcccb4ff8dc40f8176ef4544ddb1f1952ad07', // BASE ASSET ETH
};
 
const getBalance = async () => {
  const response = await fetch(MAINNET_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      query: BALANCE_QUERY,
      variables: BALANCE_ARGS,
    }),
  });
  const json: any = await response.json();
  console.log('BALANCE:', json.data.balance);
};
 
await getBalance();