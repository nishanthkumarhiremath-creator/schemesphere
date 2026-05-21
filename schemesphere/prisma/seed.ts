import { PrismaClient, Role, SchemeType } from "@prisma/client";
import { categories } from "../src/config/categories";
import { allSeedSchemes } from "../src/config/sampleSchemes";

const prisma = new PrismaClient();

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category
    });
  }

  for (const scheme of allSeedSchemes) {
    await prisma.scheme.upsert({
      where: { slug: scheme.slug },
      update: {
        name: scheme.name,
        description: scheme.description,
        summary: scheme.summary,
        benefits: scheme.benefits,
        eligibilityCriteria: scheme.eligibilityCriteria,
        requiredDocuments: scheme.requiredDocuments,
        applicationProcess: scheme.applicationProcess,
        deadline: scheme.deadline ? new Date(scheme.deadline) : null,
        benefitAmount: scheme.benefitAmount,
        schemeType: scheme.schemeType as SchemeType,
        category: scheme.category,
        state: scheme.state,
        gender: scheme.gender,
        minAge: scheme.minAge,
        maxAge: scheme.maxAge,
        minIncome: scheme.minIncome,
        maxIncome: scheme.maxIncome,
        casteCategories: scheme.casteCategories,
        source: scheme.source,
        sourceUrl: scheme.sourceUrl,
        officialLink: scheme.officialLink,
        verified: scheme.verified,
        active: scheme.active,
        lastSynced: scheme.lastSynced ? new Date(scheme.lastSynced) : null
      },
      create: {
        slug: scheme.slug,
        name: scheme.name,
        description: scheme.description,
        summary: scheme.summary,
        benefits: scheme.benefits,
        eligibilityCriteria: scheme.eligibilityCriteria,
        requiredDocuments: scheme.requiredDocuments,
        applicationProcess: scheme.applicationProcess,
        deadline: scheme.deadline ? new Date(scheme.deadline) : null,
        benefitAmount: scheme.benefitAmount,
        schemeType: scheme.schemeType as SchemeType,
        category: scheme.category,
        state: scheme.state,
        gender: scheme.gender,
        minAge: scheme.minAge,
        maxAge: scheme.maxAge,
        minIncome: scheme.minIncome,
        maxIncome: scheme.maxIncome,
        casteCategories: scheme.casteCategories,
        source: scheme.source,
        sourceUrl: scheme.sourceUrl,
        officialLink: scheme.officialLink,
        verified: scheme.verified,
        active: scheme.active,
        lastSynced: scheme.lastSynced ? new Date(scheme.lastSynced) : null
      }
    });
  }

  const users = [
    { clerkId: "admin_1", name: "Admin One", email: "admin1@schemesphere.local", role: Role.ADMIN },
    { clerkId: "admin_2", name: "Moderator One", email: "moderator@schemesphere.local", role: Role.MODERATOR },
    { clerkId: "admin_3", name: "Data Manager", email: "data@schemesphere.local", role: Role.DATA_MANAGER },
    { clerkId: "user_1", name: "Asha Kumar", email: "asha@example.com", role: Role.USER },
    { clerkId: "user_2", name: "Rahul Patil", email: "rahul@example.com", role: Role.USER }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { clerkId: user.clerkId },
      update: { name: user.name, email: user.email, role: user.role, profileComplete: true },
      create: { ...user, profileComplete: true }
    });
  }

  const asha = await prisma.user.findUniqueOrThrow({ where: { clerkId: "user_1" } });
  const rahul = await prisma.user.findUniqueOrThrow({ where: { clerkId: "user_2" } });
  await prisma.eligibilityProfile.upsert({
    where: { userId: asha.id },
    update: { age: 19, income: "2.5-5l", casteCategory: "OBC", gender: "Female", education: "graduate", occupation: "student", state: "Karnataka", areaType: "urban", aadhaarLinked: true, firstGenLearner: true },
    create: { userId: asha.id, age: 19, income: "2.5-5l", casteCategory: "OBC", gender: "Female", education: "graduate", occupation: "student", state: "Karnataka", areaType: "urban", aadhaarLinked: true, firstGenLearner: true }
  });
  await prisma.eligibilityProfile.upsert({
    where: { userId: rahul.id },
    update: { age: 36, income: "1-2.5l", casteCategory: "General", gender: "Male", education: "10+2", occupation: "farmer", state: "Maharashtra", areaType: "rural", bplCard: true, aadhaarLinked: true },
    create: { userId: rahul.id, age: 36, income: "1-2.5l", casteCategory: "General", gender: "Male", education: "10+2", occupation: "farmer", state: "Maharashtra", areaType: "rural", bplCard: true, aadhaarLinked: true }
  });

  for (const [index, scheme] of allSeedSchemes.slice(0, 10).entries()) {
    const dbScheme = await prisma.scheme.findUniqueOrThrow({ where: { slug: scheme.slug } });
    await prisma.bookmark.upsert({
      where: { userId_schemeId: { userId: index % 2 === 0 ? asha.id : rahul.id, schemeId: dbScheme.id } },
      update: { notes: "Seed bookmark" },
      create: { userId: index % 2 === 0 ? asha.id : rahul.id, schemeId: dbScheme.id, notes: "Seed bookmark" }
    });
  }

  for (const source of ["MyScheme", "National Scholarship Portal", "PM-KISAN", "AICTE", "Buddy4Study"]) {
    await prisma.syncLog.create({
      data: { source, status: "SUCCESS", schemesCount: 6, syncedAt: new Date("2026-05-21T00:00:00.000Z") }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
