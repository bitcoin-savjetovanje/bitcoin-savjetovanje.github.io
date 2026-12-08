import type { Guide } from "../guides"
import { modelPrijetnjiPrijeAlataGuide } from "./01-model-prijetnji-prije-alata"
import { hardverskiNovcaniciEkonomijaSigurnostiGuide } from "./02-hardverski-novcanici-ekonomija-sigurnosti"
import { bip39IliBitcoinCoreWalletDatotekaGuide } from "./03-bip39-ili-bitcoin-core-wallet-datoteka"
import { vlastitiBitcoinCoreNodeProvjeraGuide } from "./04-vlastiti-bitcoin-core-node-provjera"
import { debianLinuxIVerifikacijaBitcoinCoreGuide } from "./05-debian-linux-i-verifikacija-bitcoin-core"
import { bitcoinCoreNovcanikUPraksiGuide } from "./06-bitcoin-core-novcanik-u-praksi"
import { bitcoinCoreBackupGpgIOporavakGuide } from "./07-bitcoin-core-backup-gpg-i-oporavak"

export const selfCustodySeriesGuides: Guide[] = [
  modelPrijetnjiPrijeAlataGuide,
  hardverskiNovcaniciEkonomijaSigurnostiGuide,
  bip39IliBitcoinCoreWalletDatotekaGuide,
  vlastitiBitcoinCoreNodeProvjeraGuide,
  debianLinuxIVerifikacijaBitcoinCoreGuide,
  bitcoinCoreNovcanikUPraksiGuide,
  bitcoinCoreBackupGpgIOporavakGuide,
]
