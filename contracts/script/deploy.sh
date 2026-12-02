#!/usr/bin/env bash
set -euo pipefail
export PATH="$HOME/.foundry/bin:$PATH"
cd "$(dirname "$0")/.."

# Load .env
if [ -f .env ]; then set -a; source .env; set +a; fi
: "${PRIVATE_KEY:?set PRIVATE_KEY in contracts/.env}"
: "${BASE_RPC:?}"
: "${UNI_RPC:?}"
: "${LASNA_RPC:?}"

BASE_CHAIN_ID=84532
UNI_CHAIN_ID=1301
UNI_PROXY=0x775c9B990ADe401060B78D0e98684eEf8d2466C1
THRESHOLD_BPS=150
R0=1000000000000000000000      # 1000 ETH
R1=100000000000000000000000    # 100000 USDC

echo "== 1/5 MockPool A (Base Sepolia) =="
POOL_A=$(forge create src/RazryvPool.sol:RazryvPool \
  --rpc-url "$BASE_RPC" --private-key "$PRIVATE_KEY" \
  --constructor-args "$R0" "$R1" --json \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>console.log(JSON.parse(d).deployedTo))')
echo "POOL_A=$POOL_A"

echo "== 2/5 MockPool B (Unichain Sepolia) =="
POOL_B=$(forge create src/RazryvPool.sol:RazryvPool \
  --rpc-url "$UNI_RPC" --private-key "$PRIVATE_KEY" \
  --constructor-args "$R0" "$R1" --json \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>console.log(JSON.parse(d).deployedTo))')
echo "POOL_B=$POOL_B"

echo "== 3/5 ReactiveGuard (Lasna) =="
GUARD=$(forge create src/ReactiveGuard.sol:ReactiveGuard \
  --rpc-url "$LASNA_RPC" --private-key "$PRIVATE_KEY" \
  --constructor-args "$BASE_CHAIN_ID" "$UNI_CHAIN_ID" "$POOL_A" "$POOL_B" "$THRESHOLD_BPS" \
  --value 1ether --json \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>console.log(JSON.parse(d).deployedTo))')
echo "GUARD=$GUARD"

echo "== 4/5 CallbackRebalance (Unichain Sepolia) =="
CB=$(forge create src/CallbackRebalance.sol:CallbackRebalance \
  --rpc-url "$UNI_RPC" --private-key "$PRIVATE_KEY" \
  --constructor-args "$UNI_PROXY" "$GUARD" \
  --value 0.1ether --json \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>console.log(JSON.parse(d).deployedTo))')
echo "CB=$CB"

echo "== 5/5 setCallback on guard =="
cast send "$GUARD" "setCallback(address)" "$CB" \
  --rpc-url "$LASNA_RPC" --private-key "$PRIVATE_KEY" >/dev/null
echo "callback set"

echo ""
echo "=============== DEPLOYED ==============="
echo "POOL_A (Base)   = $POOL_A"
echo "POOL_B (Unichain)= $POOL_B"
echo "GUARD  (Lasna)  = $GUARD"
echo "CB     (Unichain)= $CB"
echo "========================================"
