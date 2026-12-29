import { auth } from "@clerk/nextjs/server";

const layout = async ({ children }: Readonly<{ children: React.ReactNode }>) => {
  const { userId, redirectToSignIn } = await auth();

  if (!userId) {
    return redirectToSignIn();
  }
  return <div className="mt-16">{children}</div>
}

export default layout;