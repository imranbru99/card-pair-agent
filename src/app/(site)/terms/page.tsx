import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Card Pair desk: typed hints, learner marks, staff limits, and no speech score.",
};

export default function TermsPage() {
  return (
    <>
      <p className="kicker">Terms</p>
      <h1>How to use this desk</h1>
      <div className="prose">
        <p>
          Card Pair gives you a place to store a phrase, a phonetic hint, and the marks Heard and Again. You are responsible for the words you type. A hint is a reading aid, not a claim that one pronunciation is the only one.
        </p>
        <p>
          Do not treat a filing line as a certificate. 4 of 5, 80 percent. means four of five flips were marked heard. It does not mean a voice was measured.
        </p>
        <p>
          Staff may add cards. Staff may not edit roles or delete users. Those actions are refused on the server when the signed-in role is not ADMIN. Keep at least one active admin on the install.
        </p>
        <p>
          Listed prices are information. This install does not sell a plan, process a payment, or deliver a licence file. Demo accounts on cardpair.test are for this copy of the desk.
        </p>
        <p>
          If you register an account, you get the USER role. You can keep your own cards and download your own CSV. You cannot open the admin desk.
        </p>
      </div>
    </>
  );
}
