import type * as en from '../slackPosts.js'
import type { Words } from '../../data/words.js'

export const SLACK_POSTS: Words<typeof en.SLACK_POSTS> = {
  head: 'Slack',
  notSetUp: 'Այս սերվերում Slack-ը կարգավորված չէ։',
  connect: 'Միացնել Slack-ը',
  connectAgain: 'Նորից միացնել',
  connecting: 'Միանում է…',
  disconnect: 'Անջատել',
  connectedTo: (team: string) => `Միացված է՝ ${team}`,
  connectHint: 'Յուրաքանչյուր նախագիծ կարող է իր նորությունները հրապարակել Slack ալիքում։',
  disconnectHint: 'Նախագծերը կդադարեն հրապարակել Slack-ում, և Codershive Work-ը կհեռացվի այնտեղից։',
  broken: 'Slack-ն այլևս չի ընդունում Codershive Work-ը։ Նորից միացրեք՝ շարունակելու համար։',
  previewsNeedAgain: 'Նորից միացրեք Slack-ը, որպեսզի նախագծի ալիքում տեղադրված Codershive Work-ի հղումները նախադիտում ցուցադրեն։',
  ownerConnects: 'Աշխատանքային տարածքի սեփականատերը միացնում է Slack-ը Կարգավորումներում։',
  channel: 'Slack ալիք',
  noChannel: 'Առանց ալիքի',
  privateMark: 'փակ',
  pickHint: 'Փակ ալիքները երևում են այստեղ, երբ Codershive Work-ը ավելացնում եք դրանց՝ /invite @Codershive Work։',
  willPost: (channel: string) =>
    `Այս նախագծի նոր առաջադրանքները, կատարված առաջադրանքները, մեկնաբանություններն ու հայտարարությունները կհրապարակվեն այստեղ՝ ${channel}։ Այնտեղ տեղադրված այս նախագծի հղումները նախադիտում կցուցադրեն։ Այդ ալիքում ցանկացած մարդ կարող է կարդալ դրանք, նույնիսկ եթե Codershive Work-ում չէ։`,
  postHere: (channel: string) => `Հրապարակել այստեղ՝ ${channel}`,
  posting: (channel: string, who: string) => `Հրապարակվում է այստեղ՝ ${channel}։ Ընտրել է՝ ${who}։`,
  stopped: (channel: string) => `Կանգնեցված է․ Codershive Work-ն այլևս չի կարող հրապարակել այստեղ՝ ${channel}։ Նորից ընտրեք ալիք։`,
  stop: 'Դադարեցնել հրապարակումը',
  aPrivateChannel: 'փակ ալիք',
}
