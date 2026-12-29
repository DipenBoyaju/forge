import { db } from "@/src/prisma/db";
import { Plan } from "@/types/plans";
import { auth, currentUser } from "@clerk/nextjs/server"
import { PLANS } from "./constants";

const getCurrentPlan = async (): Promise<Plan> => {
  const { has } = await auth();
  if (has({ plan: "pro" })) return "pro";
  if (has({ plan: "starter" })) return "starter";
  return "free";
}

export const checkUser = async () => {
  const user = await currentUser();
  if (!user) return null;
  const currentPlan = await getCurrentPlan();
  const existing = await db.orm.public.User.where({ clerkId: user.id }).first();

  if (existing) {
    if (existing.plan !== currentPlan) {
      return await db.orm.public.User.where({
        clerkId: user.id
      }).updateFirst({
        plan: currentPlan,
        credits: existing.credits + PLANS[currentPlan].credits,
      })
    }
    return existing;
  }

  const email =
    user.primaryEmailAddress?.emailAddress ?? user.emailAddresses[0]?.emailAddress;
  if (!email) {
    throw new Error(`Clerk user ${user.id} has no email address`);
  }

  return await db.orm.public.User.create({
    clerkId: user.id,
    name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
    email,
    imageUrl: user.imageUrl ?? "",
    credits: PLANS[currentPlan].credits,
    plan: currentPlan,
  })
}