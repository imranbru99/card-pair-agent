import bcrypt from "bcryptjs";
import { EXPECTED_LINE, HEARD, SEEDED_CARDS, SEEDED_MARKS } from "../src/lib/heard";
import { prisma } from "../src/lib/db";
import { processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.filing.deleteMany();
  await prisma.flip.deleteMany();
  await prisma.phraseCard.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.job.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Card Pair install, including roles, account deletion, heardEnabled, and every phrase card.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Desk staff. Add phrase cards, run HEARD_PCT, and edit the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Learner desk. Keep your own phrase cards, mark flips heard or again, and download your own CSV.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@cardpair.test",
      passwordHash: adminHash,
      name: "Mira Lang",
      phone: "0117 555 014",
      address: "12 Harbour Lane, Bristol",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@cardpair.test",
      passwordHash: staffHash,
      name: "Owen Blake",
      phone: "0117 555 018",
      address: "12 Harbour Lane, Bristol",
      roleId: staffRole.id,
    },
  });
  const learner = await prisma.user.create({
    data: {
      email: "user@cardpair.test",
      passwordHash: userHash,
      name: "Lila Cho",
      phone: "0117 555 042",
      address: "9 Slipway Court, Bristol",
      notifyOnHeard: true,
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Card Pair" },
      { key: "supportEmail", value: "hello@cardpair.test" },
      { key: "deskName", value: "Harbour Lane desk" },
      { key: "heardEnabled", value: "true" },
    ],
  });

  const cards = [];
  for (const item of SEEDED_CARDS) {
    cards.push(
      await prisma.phraseCard.create({
        data: {
          ownerId: learner.id,
          authorId: admin.id,
          phrase: item.phrase,
          hint: item.hint,
        },
      }),
    );
  }

  const morning = cards[0];
  await prisma.flip.createMany({
    data: SEEDED_MARKS.map((mark) => ({
      cardId: morning.id,
      markerId: learner.id,
      mark,
    })),
  });

  await prisma.job.create({
    data: {
      type: "HEARD_PCT",
      payload: JSON.stringify({}),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const filed = await prisma.phraseCard.findUnique({
    where: { id: morning.id },
    include: { flips: true },
  });
  if (!filed) throw new Error("The good morning card is missing.");
  if (filed.hint !== "GUHD MOR-ning") throw new Error(`Hint was "${filed.hint}".`);
  if (filed.filing !== EXPECTED_LINE) throw new Error(`Filing was "${filed.filing}".`);
  const heard = filed.flips.filter((flip) => flip.mark === HEARD).length;
  if (filed.flips.length !== 5 || heard !== 4) {
    throw new Error(`Expected 4 heard of 5 flips, found ${heard} of ${filed.flips.length}.`);
  }
  const again = await prisma.flip.count({ where: { mark: "AGAIN" } });
  const totalFlips = await prisma.flip.count();
  if (again !== 1 || totalFlips !== 5) throw new Error(`Seed flips were ${totalFlips} total and ${again} again.`);
  const enabled = await prisma.setting.findUnique({ where: { key: "heardEnabled" } });
  if (enabled?.value !== "true") throw new Error("heardEnabled was not true.");
  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff role includes a permission the server actions refuse.");
  }
  if (!staffKeys.has("cards.write.all")) throw new Error("Staff cannot add cards.");
  if ((await prisma.job.count({ where: { status: "failed" } })) !== 0) throw new Error("Seed left a failed job.");
  const thankYou = await prisma.phraseCard.findFirst({ where: { phrase: "thank you" } });
  if (thankYou?.filing !== "0 of 0, 0 percent.") {
    throw new Error(`Empty card filing was "${thankYou?.filing ?? ""}".`);
  }

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "the-navy-line-is-typed",
        title: "The navy line is typed",
        excerpt: "A phonetic hint on Card Pair is a line of letters, such as GUHD MOR-ning, written by a person.",
        authorName: "Ruth Adeyemi",
        published: true,
        content: article([
          "The cream face of a Card Pair card holds the phrase you want to say. The navy band underneath holds the phonetic hint. Both are plain text. An admin or a member of staff types them. A learner can type a card for themselves as well.",
          "good morning is the sample phrase on this install. The hint under it is GUHD MOR-ning. The capitals mark the stressed part for a reader. The hyphen keeps MOR-ning as one word with a break you can see. Nothing on the desk turns that line into sound.",
          "There is no microphone on the card, on the flip buttons, or in the job queue. There is no pronunciation engine scoring how close a voice came to the hint. If you want to hear the line, you hear it from a person, a class, or a recording that lives somewhere else. Then you come back and mark the flip.",
          "When the phrase or the hint changes, the stored filing line clears. HEARD_PCT can write a fresh percent after the next run. The letters you saved are the letters that come back.",
        ]),
      },
      {
        slug: "heard-and-again",
        title: "Heard and again",
        excerpt: "A learner marks a flip Heard or Again. Those two buttons are the whole record of practice.",
        authorName: "Ruth Adeyemi",
        published: true,
        content: article([
          "Open a card and you see the phrase, the navy hint, and two actions: Heard and Again. Heard means this flip felt familiar enough to count. Again means you want another pass. The desk stores the mark, who marked it, and when.",
          "The mark is not a grade from a machine. Card Pair never listens, so it cannot decide for you. If you pressed Heard by mistake, the history keeps that press. A later HEARD_PCT run counts every flip that is still on the card.",
          "Archived cards stay out of a desk-wide filing pass and cannot take a new mark until you restore them. A pass aimed at one card id still files that card, archived or not.",
          "Staff may add a phrase and a hint for a learner. Staff cannot delete an account and cannot change a role. Those two refusals live in the server actions, not only in the buttons on the page.",
        ]),
      },
      {
        slug: "how-heard-pct-writes-the-line",
        title: "How HEARD_PCT writes the line",
        excerpt: "The job files a sentence in the form 4 of 5, 80 percent. The flag that allows it is heardEnabled.",
        authorName: "Ruth Adeyemi",
        published: true,
        content: article([
          "HEARD_PCT counts flips on each open card. Heard marks are the numerator. Every flip, heard or again, is the denominator. The percent is that fraction times 100, rounded to the nearest whole number. Zero flips file 0 of 0, 0 percent.",
          "The sentence is always the same shape: the heard count, the word of, the flip count, a comma, the percent, and the word percent with a full stop. Four heard marks out of five flips become 4 of 5, 80 percent.",
          "heardEnabled is the switch. When it is on, the job writes a filing row, stores the line on the card, and leaves a notice if the learner allows notices. When it is off, the job counts the cards it saw and writes nothing. Marks you already saved stay where they are.",
          "Run the queue with the button on the admin jobs page, or from the project with npm run jobs. An empty payload covers every open card. A payload with a card id covers that card. A payload that is not an object fails that job and leaves the cards alone.",
        ]),
      },
      {
        slug: "four-of-five-on-harbour-lane",
        title: "Four of five on Harbour Lane",
        excerpt: "The seeded good morning card has five flips, four heard and one again, and files 4 of 5, 80 percent.",
        authorName: "Ruth Adeyemi",
        published: true,
        content: article([
          "This install ships with five phrase cards for Lila Cho: good morning, thank you, see you later, excuse me, and how are you. Each hint is a short reading line, from GUHD MOR-ning to HOW ar yoo.",
          "Only good morning has flips. There are five of them. Four are Heard and one is Again. After the seed job runs with heardEnabled on, that card’s filing line is 4 of 5, 80 percent. The other four cards have no flips, so each of them files 0 of 0, 0 percent.",
          "The notices on Lila’s desk repeat those lines, because notify on heard is on for that account. The audit trail records that HEARD_PCT filed the cards. It does not paste the phrases into the trail.",
          "You can add another flip on the desk. The current filing line clears until someone runs HEARD_PCT again. The new sentence will count the new total. The hint stays GUHD MOR-ning until a person edits it.",
        ]),
      },
      {
        slug: "capitals-are-a-reading-aid",
        title: "Capitals are a reading aid",
        excerpt: "Stress marks in a hint are letters you chose. They are not a score.",
        authorName: "Ruth Adeyemi",
        published: false,
        content: article([
          "GUHD is in capitals so a reader can see the beat in good. MOR-ning keeps the second stress visible. A hint can also stay in a quieter pattern, like THANK yoo or ik-SKYOOZ mee. The desk stores either pattern as text.",
          "Card Pair does not translate a hint into a phoneme chart and does not correct it. If the line is useful to the people on the desk, it is a good line. If it is not, edit it.",
        ]),
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Lila Cho",
        role: "Learner, Slipway Court",
        quote: "I marked good morning heard four times and again once. The filing line said 4 of 5, 80 percent.",
        sortOrder: 1,
        published: true,
      },
      {
        name: "Owen Blake",
        role: "Staff, Harbour Lane desk",
        quote: "I can add a phrase and a navy hint for a learner. I cannot change who is an admin, and I cannot delete an account.",
        sortOrder: 2,
        published: true,
      },
      {
        name: "Ruth Adeyemi",
        role: "Journal editor",
        quote: "The navy line is letters. I read GUHD MOR-ning the way it is printed, then the learner decides heard or again.",
        sortOrder: 3,
        published: true,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Solo desk",
        price: "£0",
        period: "each month",
        description: "A learner account, your own phrase cards, and a CSV of your flips.",
        features: "Phrase and phonetic hint\nHeard and Again marks\nYour own filing lines\nCSV download",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Class shelf",
        price: "£18",
        period: "each month",
        description: "A tutor’s shelf for a small class. Listed here so you can ask the desk. This install does not take payment.",
        features: "Staff may add cards\nHEARD_PCT for the class\nheardEnabled stays with an admin\nNo checkout on this install",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "School lane",
        price: "£64",
        period: "each month",
        description: "Several staff seats on one Harbour Lane-style desk. Write to us if you want a copy for a school.",
        features: "More than one staff account\nShared journal and price list\nAudit trail without phrase text\nStill no microphone",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.create({
    data: {
      name: "Pair mark",
      path: "/marks/pair.svg",
      mime: "image/svg+xml",
      note: "Cream flashcard with the sample phrase and a navy phonetic line. Stored as a local path. This desk does not upload files.",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.finish",
      entity: "PhraseCard",
      entityId: morning.id,
      detail: "Seeded five flips on good morning. Filing line is 4 of 5, 80 percent.",
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
