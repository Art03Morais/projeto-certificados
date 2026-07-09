use cardano/assets.{PolicyId}
use cardano/transaction.{Transaction}

validator nft_policy {
  mint(_redeemer: Data, _policy: PolicyId, _tx: Transaction) {
    True
  }

  else(_) {
    fail
  }
}
