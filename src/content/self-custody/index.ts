import type { Guide } from "../guides"
import { modelPrijetnjiPrijeAlataGuide } from "./01-model-prijetnji-prije-alata"
import { hardverskiNovcaniciEkonomijaSigurnostiGuide } from "./02-hardverski-novcanici-ekonomija-sigurnosti"
import { bip39IliBitcoinCoreWalletDatotekaGuide } from "./03-bip39-ili-bitcoin-core-wallet-datoteka"
import { vlastitiBitcoinCoreNodeProvjeraGuide } from "./04-vlastiti-bitcoin-core-node-provjera"
import { debianLinuxIVerifikacijaBitcoinCoreGuide } from "./05-debian-linux-i-verifikacija-bitcoin-core"
import { bitcoinCoreNovcanikUPraksiGuide } from "./06-bitcoin-core-novcanik-u-praksi"
import { bitcoinCoreBackupGpgIOporavakGuide } from "./07-bitcoin-core-backup-gpg-i-oporavak"
import { offlinePotpisivanjeNodeIPsbtGuide } from "./08-offline-potpisivanje-node-i-psbt"
import { bitcoinCoreVaultINodeSustaviGuide } from "./09-bitcoin-core-vault-i-node-sustavi"
import { prijelazNaStvarniBitcoinIMigracijaSBip39Guide } from "./10-prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39"
import { oporavakBezIzvornihRacunalaIGodisnjaVjezbaGuide } from "./11-oporavak-bez-izvornih-racunala-i-godisnja-vjezba"
import { jedanPotpisIliMultisigDescriptoriIPolitikeGuide } from "./12-jedan-potpis-ili-multisig-descriptori-i-politike"

export const selfCustodySeriesGuides: Guide[] = [
  modelPrijetnjiPrijeAlataGuide,
  hardverskiNovcaniciEkonomijaSigurnostiGuide,
  bip39IliBitcoinCoreWalletDatotekaGuide,
  vlastitiBitcoinCoreNodeProvjeraGuide,
  debianLinuxIVerifikacijaBitcoinCoreGuide,
  bitcoinCoreNovcanikUPraksiGuide,
  bitcoinCoreBackupGpgIOporavakGuide,
  offlinePotpisivanjeNodeIPsbtGuide,
  bitcoinCoreVaultINodeSustaviGuide,
  prijelazNaStvarniBitcoinIMigracijaSBip39Guide,
  oporavakBezIzvornihRacunalaIGodisnjaVjezbaGuide,
  jedanPotpisIliMultisigDescriptoriIPolitikeGuide,
]
