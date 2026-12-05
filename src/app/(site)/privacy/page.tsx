import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Card Pair stores: accounts, phrases, phonetic hints, and heard or again marks. No audio is recorded.",
};

export default function PrivacyPage() {
  return (
    <>
      <p className="kicker">Privacy</p>
      <h1>What stays on the desk</h1>
      <div className="prose">
        <p>
          An account stores a name, an email, a password hash, an optional phone and address, a role, and whether you want a notice when HEARD_PCT files a line. The password is hashed with bcrypt. The session is an HS256 JWT in an httpOnly cookie named cardpair_session. It lasts seven days.
        </p>
        <p>
          A phrase card stores the phrase, the phonetic hint, the learner it belongs to, the person who wrote it, and the latest filing line. A flip stores Heard or Again, who marked it, and when. Card Pair does not store audio, because it does not listen.
        </p>
        <p>
          The theme choice, light or dark, lives in local storage on your browser under the key cardpair-theme. It is not sent to the desk as an account setting.
        </p>
        <p>
          Contact messages are saved for the admin desk. They are not forwarded by email. CSV downloads contain the phrases, hints, marks, and filing lines you are allowed to see. The audit trail records actions such as “Marked heard” and does not copy the phrase into the trail.
        </p>
        <p>
          This install uses SQLite in prisma/dev.db. There is no separate analytics vendor and no payment provider.
        </p>
      </div>
    </>
  );
}
