import {BN, Interface} from "fuels";
import { MAINNET_GRAPHQL_URL } from "../../utils";

const RECEIPTS_QUERY = `query ReceiptsQuery($after: String, $first: Int) {
  blocks(after: $after, first: $first) {
    nodes {
      height,
      header {
        time
      },
      transactions {
        id,
        inputContracts,
        status {
          ... on SuccessStatus {
            receipts {
              receiptType
              rb,
              data,
            }
          }          
        }
      }
    }
  }
}`;

const mira_v1 = '0x2e40f2b244b98ed6b8204b3de0156c6961f98525c8162f80162fcf53eebd90e7';
import MiraABI from "./abi/mira_amm_contract-abi.json";
const abi = new Interface(MiraABI);
const BLOCKS_PER_REQUEST = 30;

const getReceipts = async (start: Number) => {
    const response = await fetch(MAINNET_GRAPHQL_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            query: RECEIPTS_QUERY,
            variables: {
                after: start.toString(),
                first: 35,
            },
        }),
    });
    const json: any = await response.json();

    for (const block of json.data.blocks.nodes) {
        for (const tx of block.transactions) {
            if (tx.inputContracts.includes(mira_v1)) {
                if (tx && tx.status && tx.status.receipts) {
                    for (const receipt of tx.status.receipts) {
                        if (receipt.receiptType == "LOG_DATA") {
                            const [decodedEvent] = abi.decodeLog(receipt.data, receipt.rb);
                            console.log(decodedEvent);
                        }
                    }
                }
            }
        }
    }

    await getReceipts(BLOCKS_PER_REQUEST + start.valueOf());
};

await getReceipts(28449830);