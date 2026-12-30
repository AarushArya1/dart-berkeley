import Link from "next/link";
import { Logo } from "@/components/logo";
import { BackButton } from "./back-button";
import {
  AUTO_COMPLETE_HOURS,
  DELIVERY_WINDOW_MINUTES,
  DISPUTE_WINDOW_HOURS,
  LIMITS,
  UNPAID_BAN_HOURS,
} from "@/lib/config";
import { money } from "@/lib/format";
import { CONSEQUENCES, REPORTABLE, REQUESTER_PROMISE, RUNNER_PROMISE } from "@/lib/legal";

export const metadata = { title: "Terms of Service · Dart" };

const LAST_UPDATED = "December 29, 2026";

const sections: [string, string[]][] = [
  [
    "About these terms",
    [
      "These Terms of Service govern your use of Dart, a peer-to-peer service that connects UC Berkeley students who need items picked up (Requesters) with students already heading to the store (Runners). By creating an account or using Dart, you agree to these terms.",
      "Dart only connects students. It is not a store, a delivery company or a payment service, and Runners are independent students helping each other, not Dart employees or contractors. Each order is an arrangement between the Requester and the Runner.",
    ],
  ],
  [
    "Eligibility and accounts",
    [
      "Dart is open only to current UC Berkeley students with a verified @berkeley.edu email address. You sign in with a one-time code sent to that email.",
      "You must give your real name, where you live and a US phone number. Before posting your first request or claiming your first order, you must add a Venmo username or a Zelle phone number or email, used only to pay and get paid on Dart orders.",
      "Each person may have one account. You are responsible for everything done through it, so keep your email and your handoff codes to yourself. Every account can both post requests and run orders.",
    ],
  ],
  [
    "Requests",
    [
      `A request lists the items you need, one or more stores they can come from, a drop-off area and meeting spot, and the most your Runner may spend on items. Item orders must be at least ${money(LIMITS.minOrderCents)} and, during launch, no more than ${money(LIMITS.launchMaxCents)}. If you list several stores, your Runner chooses which one to shop at.`,
      "A request stays open for the time you choose, up to 6 days. If no Runner claims it by then, it closes and you owe nothing.",
      "Runners see only your drop-off area until one claims your order. If you give a room number, your Runner may leave the order outside your door when you are not there to take it.",
    ],
  ],
  [
    "Prices, fees and payment",
    [
      "Dart does not handle money. Your Runner buys your items with their own money, and you pay them back directly by Venmo or Zelle at handoff.",
      "You pay the receipt total plus the runner fee. Dart sets the fee from the walking distance between the store and your drop-off area and from your maximum item price. When you list several stores, the fee assumes the farthest one. You see an estimate when you post and the final amount when your Runner uploads the receipt.",
      "Your Runner cannot spend more than your maximum, and you never owe more than the receipt total plus the fee. Check the receipt photo and total before paying. If they don't match, report the order instead of paying.",
      "Dart charges no service fee during the pilot. Because Dart is not a party to payments between users, it cannot issue refunds or reverse Venmo or Zelle transfers, but it will act on reports when someone breaks these terms.",
    ],
  ],
  [
    "Campus dining (Grubhub) orders",
    [
      "For campus dining spots, you order and pay for your food on Grubhub yourself and enter your Grubhub pickup code in Dart. Your Runner fronts no money: they pick the order up with your code and deliver it, and you pay them only the runner fee.",
      "Problems with the food itself, such as a wrong or missing item from the restaurant, are between you and Grubhub or the restaurant. Problems with the pickup or delivery can be reported in Dart.",
    ],
  ],
  [
    "Handoff and completion",
    [
      "When a Runner claims your order, you get a 4-digit handoff code. Meet your Runner at your drop-off spot, pay them, then give them the code. Only share the code once you have paid and have your items.",
      `Entering the code confirms that you paid and received your items, and completes the order. If you tap "I paid" and your Runner neither enters the code, confirms payment nor reports a problem within ${AUTO_COMPLETE_HOURS} hours, the order completes automatically.`,
      "If you don't show up, your Runner may leave the order at your drop-off spot with a photo. You still owe the full amount.",
    ],
  ],
  [
    "Cancellations",
    [
      "You can cancel for free until your Runner buys your items.",
      "If you cancel after they are bought, you still owe the full amount. If you don't pay, your Runner may return the items using their receipt, and your account will be banned.",
      `If your Runner hasn't delivered within ${DELIVERY_WINDOW_MINUTES} minutes of claiming your order, you may cancel and owe nothing.`,
    ],
  ],
  ["Requester commitments", [REQUESTER_PROMISE]],
  [
    "Runner commitments",
    [
      `Once you claim an order, you have ${DELIVERY_WINDOW_MINUTES} minutes to buy the items and hand them off. If you haven't bought them in that time, the order returns to the shopping list. If you deliver after the window, the Requester may cancel and owe nothing.`,
      "You choose the most you are willing to front for one order, and you will only see and claim orders at or under it. You can change it any time.",
      "Buy only what was requested and stay within the Requester's maximum. Right after buying, upload a clear photo of the receipt and enter its exact total. Entering a total that doesn't match the receipt will get you banned. Keep the paper receipt until you are paid.",
      "At handoff, get paid first, then enter the Requester's code. Ask only for the receipt total plus the fee shown in the app.",
      RUNNER_PROMISE,
    ],
  ],
  [
    "Restricted items",
    [
      "Alcohol, tobacco and nicotine products (including vapes), cannabis and CBD, prescription drugs, lottery tickets and anything else that is age-restricted or illegal may not be requested, purchased or delivered through Dart. Requests that include them will be removed.",
    ],
  ],
  [
    "Reports, disputes and enforcement",
    [
      `Runners: if a Requester doesn't pay, report it from the order. Their account is suspended immediately and banned if they haven't paid within ${UNPAID_BAN_HOURS} hours. Paying, and the Runner confirming it, lifts the suspension.`,
      `Requesters: if items are wrong, damaged or missing, or a Runner asks for more than the receipt total plus the fee, report it from the order within ${DISPUTE_WINDOW_HOURS} hours of completion.`,
      "The Dart team reviews every report and may warn, suspend or ban any account that breaks these terms, misuses Dart or acts unsafely. Dart may also remove requests or accounts at its discretion.",
      REPORTABLE,
      "Dart keeps order records and may share them with the other party, UC Berkeley or law enforcement when someone takes items or money without paying or delivering.",
    ],
  ],
  [
    "Floor Battle and promotions",
    [
      "Dart may run promotions such as Floor Battle, where floors earn points for sign-ups, completed orders, deliveries and invites. Only completed orders count, and points are limited between the same two people and for invites.",
      "Dart may remove points or participants for fake orders, self-dealing or other abuse, and may change or end a promotion at any time. Prizes have no cash value.",
    ],
  ],
  [
    "Privacy and communications",
    [
      "Requests are shown only to verified students. Your name and exact drop-off spot stay hidden until a Runner claims your order, and your Venmo or Zelle is shown only to the other person on an order you share.",
      "Receipt and delivery photos are visible to both people on the order and to the Dart team.",
      "Dart uses your phone number to text you about your orders and may send push notifications if you allow them. Message and data rates may apply. Reply STOP to opt out of texts.",
    ],
  ],
  [
    "Disclaimers and limitation of liability",
    [
      "Dart is provided \"as is\" during an early pilot and may change, pause or stop at any time. Dart does not guarantee that a request will be claimed, that items will be in stock or that any user will act as promised.",
      "Dart is not responsible for the quality or safety of items, for losses from payments between users or for the conduct of other users, to the fullest extent permitted by law. Use good judgment, meet in safe, well-lit places and report anything that goes wrong.",
    ],
  ],
  [
    "Changes to these terms",
    [
      "Dart may update these terms as the service changes. The date at the top shows when they last changed, and continuing to use Dart after an update means you accept it.",
    ],
  ],
];

export default function TermsPage() {
  return (
    <div className="min-h-dvh bg-white">
      <div className="pt-safe mx-auto max-w-2xl px-5 pb-16">
        <div className="pt-4">
          <div className="flex items-center justify-between">
            <BackButton />
            <Link href="/" aria-label="Dart home">
              <Logo size={28} />
            </Link>
          </div>
        </div>
        <h1 className="mt-8 text-3xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted">Last updated {LAST_UPDATED}</p>
        <section className="mt-8 rounded-2xl border border-danger/25 bg-danger-soft/40 p-5">
          <h2 className="text-lg font-bold">If someone breaks the deal</h2>
          <p className="mt-1 text-sm text-muted">{REPORTABLE}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["Requesters", CONSEQUENCES.requester],
                ["Runners", CONSEQUENCES.runner],
              ] as const
            ).map(([who, rows]) => (
              <dl key={who} className="space-y-2 text-sm">
                <p className="text-[13px] font-bold uppercase tracking-wider text-muted">{who}</p>
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-bold text-ink">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </section>
        <div className="mt-8 space-y-8">
          {sections.map(([title, paras], i) => (
            <section key={title}>
              <h2 className="text-lg font-bold">
                {i + 1}. {title}
              </h2>
              <div className="mt-2 space-y-2 text-[15px] leading-relaxed text-muted">
                {paras.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
